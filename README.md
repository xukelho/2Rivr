# 2Rivr • Rivr Valley

[Português](https://xukelho.github.io/2Rivr/) · [English](https://xukelho.github.io/2Rivr/?lang=en)

O GitHub Pages publica a raiz da branch `main`. O Rivr Valley mostra uma interpretação voxel de Pedorido, em Castelo de Paiva. A vista inicial orbita a Ponte Velha. Pode pausar o movimento no mapa. O botão «Visitar Pedorido», junto ao mapa, abre a visita à aldeia. Use as setas para mudar de vista e Esc para voltar à simulação. «Recomeçar» leva a câmara diretamente à vista inicial. A ligação `/valley/` mantém-se disponível. Os antigos endereços HTML encaminham para a página inicial ou para o contacto.

## Histórico

O [Rivr Valley original](https://github.com/xukelho/2Rivr/tree/historico/rivr-valley) está guardado na branch `historico/rivr-valley`, no commit `2b62f32255914537cf71914ed2a76248576bde74`.

A [versão anterior ao Rivr Valley](https://github.com/xukelho/2Rivr/tree/historico/antes-do-rivr-valley) está guardada na branch `historico/antes-do-rivr-valley`, no commit `fdd297c950746871ff844aef1c4e15f8204d538d`.

## Alterar e testar

Use Node.js 22 ou superior e Python 3.

```sh
npm ci
npm run build
npm start
```

O servidor local abre em http://localhost:3000/. Para criar uma cópia portátil, execute `npm run offline`.

- Edite a página em `valley/index.html`, os textos e as interações em `valley/tour.js` e os estilos em `valley/valley.css`.
- A cena 3D usa Three.js. Edite o terreno, a animação e as câmaras em `src/valley.js` e os monumentos em `src/pedorido.js`. As fotografias do projeto [Pedorido-V2](https://github.com/xukelho/Pedorido-V2) serviram de referência para os modelos. O ficheiro `valley/view.webp` serve de imagem inicial e de alternativa em dispositivos sem WebGL.
- Execute `npm run build` antes de publicar. Inclua no commit o HTML gerado na raiz e o ficheiro `valley/scene.js`. O GitHub Pages serve os ficheiros já compilados.
- A encomenda é uma simulação local. O botão de contacto abre a aplicação de email com o endereço `geral@2rivr.pt`.
