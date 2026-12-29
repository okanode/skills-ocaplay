# Skills do Ocaplay

Pacotes de skills que a pessoa pode adicionar no Ocaplay. Cada skill é uma cópia da versão que conferimos, sem mudanças além das listadas abaixo, com a licença e o crédito de quem fez.

- `catalog.json`: a lista que o app lê, com o tamanho e o sha256 de cada arquivo. Em `installs`, quantas vezes cada skill foi instalada segundo o [skills.sh](https://skills.sh) e o dia em que o número foi lido.
- `packs/<pacote>/pack.json`: nome, descrição, origem e versão do pacote, e em `details` o nome, a explicação, as tags e a pasta de origem de cada skill. Os textos ficam em português, em inglês dentro de `en`, em espanhol dentro de `es` e em francês dentro de `fr`. `use` é a frase em inglês, com até 60 letras, que diz à IA quando abrir a skill.
- `packs/<pacote>/skills/`: as skills.

| Pacote | Skills | Origem | Licença |
|---|---|---|---|
| Inimigos que pensam | `game-ai`, `ai-behavior-trees-utility-ai` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Mais estilos de jogo | `card-game`, `fps-shooter`, `puzzle`, `roguelike`, `rpg`, `survival-crafting`, `tower-defense`, `visual-novel` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/genres) | Apache 2.0 |
| Salvar e conversar | `dialogue-systems`, `save-systems` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Mundos gerados | `procedural-gen` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Efeitos especiais | `shader-programming` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Jogo 2D com PixiJS | `pixijs-rendering` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |
| Cena 3D avançada | `threejs-fundamentals`, `threejs-geometry`, `threejs-interaction`, `threejs-labels`, `threejs-lighting`, `threejs-loaders`, `threejs-materials`, `threejs-textures` | [threejs-skills, versão `9dd1234`](https://github.com/CloudAI-X/threejs-skills/tree/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills) | MIT |
| Efeitos no jogo 3D | `threejs-postprocessing`, `threejs-shaders` | [threejs-skills, versão `9dd1234`](https://github.com/CloudAI-X/threejs-skills/tree/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills) | MIT |
| Movimento e física 3D | `threejs-animation`, `threejs-physics` | [threejs-skills, versão `9dd1234`](https://github.com/CloudAI-X/threejs-skills/tree/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills) | MIT |
| Som no jogo 3D | `threejs-audio` | [threejs-skills, versão `9dd1234`](https://github.com/CloudAI-X/threejs-skills/tree/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills) | MIT |
| 3D em outros lugares | `threejs-exporters`, `threejs-react-three-fiber`, `threejs-webxr` | [threejs-skills, versão `9dd1234`](https://github.com/CloudAI-X/threejs-skills/tree/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills) | MIT |
| Jogo 3D leve | `threejs-asset-pipeline`, `threejs-performance` | [threejs-skills, versão `9dd1234`](https://github.com/CloudAI-X/threejs-skills/tree/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills) | MIT |
| Jogo com prazo curto | `game-jam` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/workflows) | Apache 2.0 |
| Criar no Blender | `blender-addon-development`, `blender-animation`, `blender-asset-qa`, `blender-camera-framing`, `blender-character-rigging`, `blender-clothing`, `blender-compositing`, `blender-core`, `blender-environment-kits`, `blender-export-pipelines`, `blender-facial-shapekeys`, `blender-game-optimization`, `blender-gaussian-splats`, `blender-geometry-nodes`, `blender-hair-grooming`, `blender-hardsurface-modeling`, `blender-lighting-lookdev`, `blender-pbr-materials`, `blender-pipeline-automation`, `blender-rendering`, `blender-retopology-uv`, `blender-scene-setup`, `blender-sculpting`, `blender-simulation`, `blender-stylized-npr`, `blender-texture-baking`, `blender-video-editing`, `blender-weather-fx` | [blender-skills, versão `04fbfe6`](https://github.com/EL4CTEO/blender-skills/tree/04fbfe6f4e93a9c9df623144e4ba64e43645a58b/skills) | MIT |
| Unity | `unity-animation`, `unity-build-pipeline`, `unity-build-size`, `unity-csharp-scripting`, `unity-input-system`, `unity-navmesh`, `unity-physics`, `unity-scriptableobjects`, `unity-tilemap-2d` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/unity) | Apache 2.0 |
| Godot | `godot-2d-movement`, `godot-3d-essentials`, `godot-animation`, `godot-audio`, `godot-csharp`, `godot-export`, `godot-gdscript`, `godot-gdscript-headless-testing`, `godot-multiplayer`, `godot-nodes-scenes`, `godot-physics`, `godot-resources`, `godot-shaders`, `godot-signals-groups`, `godot-tilemap`, `godot-ui-control` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/godot) | Apache 2.0 |
| Roblox | `roblox-characters`, `roblox-datastores`, `roblox-luau`, `roblox-networking`, `roblox-physics`, `roblox-simulator-economy`, `roblox-studio-workflow`, `roblox-ui` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/other-engines) | Apache 2.0 |
| Mais motores | `bevy-ecs`, `defold-core`, `love2d-core`, `pygame-core`, `ebitengine-game` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills) | Apache 2.0 |
| Unreal | `unreal-behavior-trees`, `unreal-blueprints`, `unreal-cpp-gameplay`, `unreal-enhanced-input`, `unreal-niagara`, `unreal-packaging` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/unreal) | Apache 2.0 |
| Som e música | `audio-design` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Câmera | `camera-systems` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Imagens | `create-game-assets` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Plano do jogo | `game-docs` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/workflows) | Apache 2.0 |
| Impacto | `game-feel` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Passo a passo | `game-loop` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/workflows) | Apache 2.0 |
| Menus e telas | `game-ui-ux` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Luz e efeitos | `game-visuals` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Controles | `input-systems` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Fases | `level-design` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Jogo mais leve | `performance-optimization` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Colisão 2D | `phaser-arcade-physics` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |
| Base 2D | `phaser-core` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |
| Física | `physics-tuning` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/disciplines) | Apache 2.0 |
| Pulo de plataforma | `platformer` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/genres) | Apache 2.0 |
| Teste rápido | `prototype-fast` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/workflows) | Apache 2.0 |
| Modelos 3D | `threejs-gltf-loading` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |
| Luz e materiais | `threejs-materials-lighting` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |
| Mundo 3D | `threejs-scene-setup` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |
| Jogar e conferir | `web-game-playtest` | [gamedev-skills, versão `2edd54a`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/2edd54a2af7234030770e862b155057df79988be/skills/web-engines) | Apache 2.0 |

Diferenças das cópias:

- `blender-core`: em `scripts/run_in_blender.py`, a busca de ferramentas também olha as pastas em que o app guarda cada skill.

Mudou um arquivo de uma skill? Aumente `version` no `pack.json`. Se mudaram só os textos, deixe como está: o aviso de versão nova é só para arquivos.

Os pacotes de uma skill com o nome dela, como `platformer`, são cópias das que já vêm no Ocaplay. O app não as oferece enquanto a pessoa as tiver.

Antes de publicar, rode sempre `node scripts/catalog.mjs --write`: ele gera a lista e lê de novo as instalações.

Os autores originais não têm ligação com o Ocaplay.
