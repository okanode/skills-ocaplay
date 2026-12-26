# Skills do Ocaplay

Pacotes de skills que a pessoa pode adicionar no Ocaplay. Cada skill é uma cópia sem mudanças da versão que conferimos, com a licença e o crédito de quem fez.

- `catalog.json`: a lista que o app lê, com o tamanho e o sha256 de cada arquivo.
- `packs/<pacote>/pack.json`: nome, descrição, origem e versão do pacote.
- `packs/<pacote>/skills/`: as skills.

| Pacote | Skills | Origem | Licença |
|---|---|---|---|
| Inimigos que pensam | `game-ai`, `ai-behavior-trees-utility-ai` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Mais estilos de jogo | `card-game`, `fps-shooter`, `puzzle`, `roguelike`, `rpg`, `survival-crafting`, `tower-defense`, `visual-novel` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/genres) | Apache 2.0 |
| Salvar e conversar | `dialogue-systems`, `save-systems` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Mundos gerados | `procedural-gen` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Efeitos especiais | `shader-programming` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Jogo 2D com PixiJS | `pixijs-rendering` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |

Mudou um pacote? Aumente `version` no `pack.json` e rode `node scripts/catalog.mjs --write`.

Os autores originais não têm ligação com o Ocaplay.
