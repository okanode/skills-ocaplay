// node scripts/catalog.mjs          confere se catalog.json bate com os arquivos, sem internet
// node scripts/catalog.mjs --write  gera catalog.json de novo e lê as instalações no skills.sh
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const PACKS = join(ROOT, 'packs')
const OUTPUT = join(ROOT, 'catalog.json')
const SKILLS_SITE = 'https://www.skills.sh/'
const PAUSE_MS = 3000
const TIMEOUT_MS = 30_000
const UNITS = { '': 1, K: 1e3, M: 1e6 }

function listFiles(folder) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isDirectory())
    .map((entry) => {
      const file = join(entry.parentPath, entry.name)
      if (!entry.isFile()) throw new Error(`Só arquivo comum pode entrar no pacote: ${file}`)
      const bytes = readFileSync(file)
      return {
        path: relative(folder, file).split(sep).join('/'),
        size: bytes.length,
        sha256: createHash('sha256').update(bytes).digest('hex')
      }
    })
    .filter((file) => file.path !== 'pack.json')
    .sort((a, b) => (a.path < b.path ? -1 : 1))
}

function readCount(text) {
  const [, number, unit] = /^(\d+(?:\.\d+)?)([KM]?)$/.exec(text) ?? []
  if (!number) throw new Error(`Número que não sei ler no skills.sh: ${text}`)
  return Math.round(Number(number) * UNITS[unit])
}

/** As instalações de cada skill de um repositório, pela página pública dele. */
async function readRepository(url) {
  const path = new URL(url).pathname.toLowerCase()
  const page = new URL(path, SKILLS_SITE).href
  const response = await fetch(page, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!response.ok) throw new Error(`${page} respondeu ${response.status}`)
  const html = await response.text()
  const skills = {}
  for (const [, href, content] of html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)) {
    const name = href.startsWith(`${path}/`) ? href.slice(path.length + 1) : ''
    if (/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
      skills[name] = readCount(content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).at(-1))
    }
  }
  const total = Number(/(\d+) agent skills?/.exec(html)?.[1])
  const found = Object.keys(skills).length
  if (found === 0 || found !== total) throw new Error(`${page}: li ${found} de ${total} skills`)
  return skills
}

/** Todas as skills de cada repositório: as que já vêm no app também estão neles. */
async function readInstalls(packs) {
  const repositories = {}
  for (const url of new Set(packs.map(({ source }) => source.url))) {
    if (Object.keys(repositories).length > 0) await wait(PAUSE_MS)
    repositories[url] = await readRepository(url)
  }
  const all = packs.flatMap(({ skills, source }) => skills.map((name) => ({ name, source })))
  const missing = all.filter(({ name, source }) => repositories[source.url][name] === undefined)
  console.log(`${all.length - missing.length} de ${all.length} skills com número`)
  if (missing.length > 0) console.log(`Sem número: ${missing.map(({ name }) => name).join(', ')}`)
  // 'sv' escreve a data como 2026-12-27.
  return { readOn: new Date().toLocaleDateString('sv'), repositories }
}

/** Os tamanhos que o app lê. Um texto maior some da tela, e às vezes leva os outros do pacote. */
function checkText(where, text, max) {
  if (typeof text !== 'string' || !text.trim()) throw new Error(`Falta ${where}`)
  if (text.length > max) throw new Error(`${where} tem ${text.length} letras; o máximo é ${max}`)
}

function checkWords(id, { title, description, needs, en, es, fr, details }) {
  for (const [language, words] of Object.entries({ português: { title, description, needs }, inglês: en, espanhol: es, francês: fr })) {
    checkText(`title de ${id} em ${language}`, words?.title, 80)
    checkText(`description de ${id} em ${language}`, words.description, 300)
    if (needs) checkText(`needs de ${id} em ${language}`, words.needs, 80)
  }
  for (const { skill, title, summary, en, es, fr, use } of details) {
    for (const [language, words] of Object.entries({ português: { title, summary }, inglês: en, espanhol: es, francês: fr })) {
      checkText(`title de ${skill} em ${language}`, words?.title, 60)
      checkText(`summary de ${skill} em ${language}`, words.summary, 200)
    }
    if (use !== undefined) checkText(`use de ${skill}`, use, 60)
  }
}

const packs = readdirSync(PACKS)
  .sort()
  .map((id) => {
    const folder = join(PACKS, id)
    const pack = JSON.parse(readFileSync(join(folder, 'pack.json'), 'utf8'))
    const skills = readdirSync(join(folder, 'skills')).sort()
    const missing = skills.filter((name) => !pack.details?.some(({ skill }) => skill === name))
    if (missing.length > 0) throw new Error(`Falta details em ${id}: ${missing.join(', ')}`)
    checkWords(id, pack)
    return {
      id,
      ...pack,
      skills,
      files: listFiles(folder)
    }
  })
// O app recusa um pacote com uma skill que já está no computador.
const names = packs.flatMap(({ skills }) => skills)
const repeated = names.filter((name, index) => names.indexOf(name) !== index)
if (repeated.length > 0) throw new Error(`Skill em mais de um pacote: ${repeated.join(', ')}`)

const write = process.argv.includes('--write')
const published = readFileSync(OUTPUT, 'utf8')
const installs = write ? await readInstalls(packs) : JSON.parse(published).installs
const catalog = `${JSON.stringify({ format: 1, installs, packs }, null, 2)}\n`

if (write) {
  writeFileSync(OUTPUT, catalog)
} else if (published !== catalog) {
  throw new Error('catalog.json não bate com os arquivos. Rode com --write e confira a mudança.')
}
console.log(`${packs.length} pacote(s) no catálogo`)
