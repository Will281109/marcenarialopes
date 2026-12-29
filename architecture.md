# Arquitetura e direção de interface — Atelier Marcenaria

## Arquitectura

Site multipágina estático, sem framework ou backend próprio. Páginas HTML em `index.html` e `paginas/`, estilos partilhados em `css/styles.css` e comportamento progressivamente melhorado em JavaScript vanilla dentro de `js/`. O hero da homepage usa o vídeo fornecido pelo proprietário em `videos/video-1.mp4`, com reprodução silenciosa em loop, imagem de fallback e desativação para `prefers-reduced-motion`. O configurador 3D do MVP vive em `paginas/configurador3d.html`, `css/configurador3d.css` e `js/configurador3d.js`, usando Three.js via import map CDN para montar módulos paramétricos leves no navegador; não depende de modelos 3D proprietários nem de servidor próprio. Os ficheiros de imagem continuam locais em `img/`. A finalização do orçamento envia o resumo ao endpoint externo FormSubmit para `lopex.willian@gmail.com`, sem persistência local; o WhatsApp permanece como alternativa imediata.

O formulário de orçamento aceita vários ambientes no mesmo pedido, mantém a seleção no resumo e na mensagem enviada, e oferece uma referência opcional de limite de investimento apenas para orientar a conversa; não há cálculo automático nem persistência desse dado no site. O servidor de desenvolvimento serve os ficheiros estáticos em `0.0.0.0:3000`. Os caminhos das páginas são publicados em `public/manus-routes.json`.

## Direcção de interface

- **Movimento:** editorial contemporâneo de marcenaria sob medida, com modo nocturno por defeito. Preservar fotografias, Cormorant Garamond, Inter e acentos minerais/dourados; madeira e luz quente contrastam com fundos de carvão.
- **Princípios:** mostrar caminhos essenciais e autorais sem hierarquizar a pessoa; escolhas fáceis de explorar; investimento explicado com honestidade; navegação acessível a teclado, toque e movimento reduzido.
- **Cores:** carvão e superfícies escuras como base; texto marfim de alto contraste; dourado para acentos, nunca como único indicador de estado.
- **Layout:** homepage em narrativa de rolagem livre, com CTA por prioridade, atalhos por ambiente e portfólio alternado para criar cadência. Páginas internas com imagem e informação em dois painéis no desktop e disposição vertical em ecrãs estreitos.
- **Elementos de assinatura:** títulos editoriais de serifa; etiquetas pequenas em caixa alta; fotografia ampla; swatches; cartões Essencial/Autoral com o ponto de partida preservado no briefing.
- **Interacção:** controlos manuais e previsíveis. Sem scroll-jacking, autoplay ininterrupto ou informação dependente apenas de hover.
- **Configurador 3D:** composição procedural de módulos, câmera orbitável, materiais MDF por swatch, medidas aproximadas, quantidade paramétrica de módulos e detalhes selecionáveis. Na cozinha, a quantidade controla a sequência de armários; no closet, controla os vãos de organização. A visualização é uma referência espacial; o investimento só é confirmado após análise do escopo.
- **Movimento:** entradas subtis nas secções, respeitando `prefers-reduced-motion`. Scroll normal continua livre.
- **Tipografia:** Cormorant Garamond para títulos e marca; Inter para navegação, campos e texto corrente.
- **Posicionamento:** marcenaria sob medida para diferentes níveis de investimento — do funcional e mais acessível ao autoral e de maior investimento — sem tabelas ou promessas de preço antes de avaliar o escopo.
- **Tom de voz:** directo, cuidado e específico. Exemplos: “Escolha o ambiente e a linguagem que procura.” “O atelier confirma o investimento depois de analisar o escopo.”

## Limites do conteúdo

Não inventar morada, clientes, testemunhos, fotografias de obras concluídas, prazos, preços, garantias ou capacidade de produção. Identificar o portfólio como inspiração quando não houver proveniência confirmada. O contacto comercial confirmado pelo proprietário é +55 61 99860-5511.

## Extensão de ambientes — Lavanderia

A página `paginas/lavanderia.html` reutiliza o shell de ambiente (`room-page`, `room-hero`, `room-intro`, `room-explorer`, `room-note` e `room-cta`) e o motor compartilhado de `js/rooms.js`. O cadastro independente `data.lavanderia` mantém os textos em português e espanhol do Paraguai, três estilos e cinco tons explícitos por estilo. A condição de preservação de `style.tones` impede que a geração automática de tons baseada em nomes numerados substitua as imagens reais fornecidas.

Os quinze assets ficam em `img/`: cinco prefixados por `lavanderiaminimalista`, cinco por `lavanderiaEscandinava` e cinco por `lavanderiaindustrial`. A homepage mantém filtro e cartão de lavanderia após Home office em `index.html`; as rotas são declaradas em `manus-routes.json` e `public/manus-routes.json`.
