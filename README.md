# O Machado do Trovão — V1
Jogo de plataforma para navegador, sem dependências externas.
## Local
Execute `npm start` e abra http://localhost:3000. Também é possível abrir public/index.html diretamente.
## GitHub e Render
Extraia o ZIP, crie um repositório no GitHub e envie os arquivos da pasta (package.json, server.js, render.yaml, public e README.md). No Render, crie um Web Service conectado ao repositório, runtime Node, build `npm install`, start `npm start`. Ou use Blueprint com render.yaml. Abra a URL fornecida pelo Render.
## Controles
A/D ou setas, espaço para pular, J para machado, K para raio. Botões na tela para celular.

V2: sprites PNG recortados, animações visuais, fundos e plataformas ilustradas.


## Upload dividido
Envie public e public2 separadamente, mantendo ambas na raiz ao lado de server.js. O servidor busca os assets nas duas pastas. Use Web Service Node no Render.
