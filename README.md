# Pausa Clara

Site educativo e reflexivo (não faz diagnóstico). A pessoa responde a afirmações numa escala de
"discordo totalmente" a "concordo totalmente" e recebe um **perfil de tendências** em 10 eixos. O **Mapa neural**
reúne 10 temas de estudo, com texto, estudiosos, livros, filmes, citações e referências.

Projeto integrador SENAI. Sem cadastro: as respostas ficam salvas só no navegador (`localStorage`).
Os textos dos temas vêm do **Firestore**, com uma cópia local de segurança.

## Como rodar no computador

O site usa módulos JavaScript (`import`), então **não funciona com duplo clique** no `index.html`.
Use um servidor local:

1. Abra a pasta no **VS Code**.
2. Instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

Alternativa: na pasta do projeto, rode `python -m http.server 8000` e abra `http://localhost:8000`.

## Como o projeto está organizado

```
index.html            estrutura da página (uma só: é uma SPA)
css/                  base · capa · layout · mapa · telas · extras
data/                 CONTEÚDO (edite aqui, sem mexer na lógica)
  afirmacoes.js         200 afirmações (20 por eixo), a escala de -100 a +100 e os modos 60 / 120 / 200
  aprofundamento/       estudo aprofundado de cada tema (1 arquivo por tema)
  eixos.js              os 10 eixos (nome, lados, leituras e dicas; 1 eixo por tema)
  perfis.js             os 36 perfis nomeados do resultado (alvo de cada um nos eixos)
  temas.js              os 10 temas do Mapa neural
  apoio.js              canais de apoio (CVV, SAMU)
  faq.js                perguntas frequentes da página inicial
  projeto.js            nome, ano e instituição
js/                   LÓGICA
  main.js               ponto de entrada, desenha a tela certa
  rotas.js              rotas por "#": #/inicio #/perguntas #/resultado #/mapa #/tema/ansiedade
  estado.js             respostas salvas, histórico, tema claro/escuro
  pontuacao.js          cálculo do perfil (sem tela: é testável)
  firebase.js           leitura dos temas no Firestore
  agregar.js            junta estudiosos, livros, filmes e frases de todos os temas
  cerebro3d.js          cérebro 3D do Mapa neural (canvas, sem bibliotecas)
  midia.js · fotos.js · capas.js   imagens locais (lê img/manifesto.json)
  utils.js              funções pequenas de apoio
  telas/                capa · perguntas · resultado · mapa · estudo · diretorio (Explorar)
                        · paginas (Sobre, Metodologia, Termos, Privacidade, Créditos) · rodape
img/                  fotos dos estudiosos, capas de livros e pôsteres de filmes, mais o manifesto.json
tests/                testes automáticos
firestore.rules       regras de segurança do banco
```

Regra de ouro: **texto e conteúdo ficam em `data/`; comportamento fica em `js/`.**

## Como a pontuação funciona

- Cada afirmação pertence a um eixo e tem um lado: `"a"` (pesado) ou `"b"` (leve).
- A resposta vai de **-100** (discordo totalmente) a **+100** (concordo totalmente), por barra ou por 7 botões.
- Concordar com uma afirmação do lado B empurra o eixo para B; do lado A, para A.
- A posição do eixo vai de 0 (todo A) a 100 (todo B). Perto de 50 é meio-termo.
- Cada eixo tem 20 afirmações (10 de cada lado), para evitar marcar tudo igual sem pensar.
- Modos: **básica (60), ampla (120) e extrema (200)**. Todos cobrem os 10 eixos de forma equilibrada.
  A rodada fica salva: dá para pausar e continuar depois.
- O perfil nomeado é o dos 36 perfis cujo alvo mais combina com **todos** os eixos juntos.
- O "sinal de atenção" (caixa de apoio em destaque) liga quando 4 ou mais eixos ficam com posição de 25 ou menos.
  **Esse limite é uma escolha simples do projeto e deve ser validado por um profissional de psicologia.**

## Testes

```
node --test tests/pontuacao.test.mjs
```

Verificam a estrutura das afirmações, a cobertura dos eixos, o cálculo do perfil, os estudos e a combinação dos
temas locais com o Firestore.

## Firestore

- **Regras** (`firestore.rules`): leitura pública e escrita bloqueada. Para publicar, cole o conteúdo no console do
  Firebase, em **Firestore → Regras**.
- **Dados:** coleção `mapa_neural`, um documento por tema (o ID do documento é o id do tema). Os campos são os de
  `data/temas.js` e `data/aprofundamento/`.
- **Cópia local:** se o Firestore estiver fora do ar ou vazio, o site usa `data/temas.js`. Para um campo que
  existe nos dois lugares, o site mostra o do Firestore.
- **Para alterar um texto:** edite o documento do tema no console do Firebase e, para manter a cópia local igual,
  edite também `data/temas.js` ou `data/aprofundamento/`. Mudar só o arquivo local não muda o que os visitantes veem.

A `apiKey` do Firebase no código pode ser pública; o que protege os dados são as regras.

## Imagens

As fotos dos estudiosos, as capas dos livros e os pôsteres dos filmes ficam em `img/estudiosos`, `img/livros` e
`img/filmes`, e `img/manifesto.json` lista o arquivo de cada um. O site não faz consultas a outros sites para
buscar imagens. Sem imagem, aparecem as iniciais (pessoas) ou uma capa gerada com título e autor (obras).

Para acrescentar uma imagem:

1. Salve o arquivo na pasta do tipo, com o nome do item em minúsculas, sem acento e com hífen
   (por exemplo, `kristin-neff.jpg` ou `o-demonio-do-meio-dia.jpg`).
2. Acrescente uma entrada no `manifesto.json`, com o nome do item exatamente como aparece nos dados:

```
"Kristin Neff": { "arquivo": "kristin-neff.jpg", "pagina": "https://link-da-foto", "fonte": "Nome do site" }
```

Nas fotos dos estudiosos, `pagina` e `fonte` formam o crédito mostrado no cartão. Para livros e filmes, basta o
`arquivo`. Capas e pôsteres pertencem aos seus detentores de direitos e aparecem só para identificar a obra, com
finalidade educativa.

## Mapa neural 3D

O cérebro é desenhado em canvas (`js/cerebro3d.js`): gira sozinho e com o arrastar do mouse ou do dedo, e cada
ponto grande e brilhante é um tema (contorno dourado = sugerido pelo seu último perfil). No celular, o primeiro
toque mostra a prévia e o segundo abre o estudo. Quem prefere menos movimento (configuração do sistema) vê o
cérebro parado. A lista "Todos os temas" abaixo serve para navegar pelo teclado.

## Publicar

Qualquer hospedagem estática serve. As mais simples:

- **Firebase Hosting:** `firebase init hosting` e `firebase deploy`.
- **GitHub Pages:** envie a pasta para um repositório e ative o Pages nas configurações.

Antes de publicar, confira se a regra de escrita do Firestore continua bloqueada (`allow write: if false;`).

## Para o relatório do SENAI

| Entrega | De onde sai |
|---|---|
| Protótipo funcional | este site; fluxo: início → perguntas → perfil → mapa neural → tema |
| Requisitos / UML | funcionalidades acima e a estrutura de `js/` e `data/` |
| Modelagem do banco | coleção `mapa_neural` (um documento por tema) e chaves do `localStorage` |
| Relatório de testes | `tests/` e teste manual com pessoas reais |
| Manual do usuário | telas: início, perguntas, perfil, mapa neural, estudo de tema |
| Guia de instalação | seções "Como rodar" e "Publicar" deste arquivo |
