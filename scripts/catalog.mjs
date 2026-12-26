// node scripts/catalog.mjs          confere se catalog.json bate com os arquivos
// node scripts/catalog.mjs --write  gera catalog.json de novo
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const PACKS = join(ROOT, 'packs')
const OUTPUT = join(ROOT, 'catalog.json')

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

const packs = readdirSync(PACKS)
  .sort()
  .map((id) => {
    const folder = join(PACKS, id)
    const pack = JSON.parse(readFileSync(join(folder, 'pack.json'), 'utf8'))
    const skills = readdirSync(join(folder, 'skills')).sort()
    const missing = skills.filter((name) => !pack.details?.some(({ skill }) => skill === name))
    if (missing.length > 0) throw new Error(`Falta details em ${id}: ${missing.join(', ')}`)
    return {
      id,
      ...pack,
      skills,
      files: listFiles(folder)
    }
  })
const catalog = `${JSON.stringify({ format: 1, packs }, null, 2)}\n`

if (process.argv.includes('--write')) {
  writeFileSync(OUTPUT, catalog)
} else if (readFileSync(OUTPUT, 'utf8') !== catalog) {
  throw new Error('catalog.json não bate com os arquivos. Rode com --write e confira a mudança.')
}
console.log(`${packs.length} pacote(s) no catálogo`)
