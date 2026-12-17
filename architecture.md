# Lumina Marcenaria — Arquitetura e direção visual

## Arquitetura

Site estático de alta conversão, construído com HTML semântico, CSS moderno e JavaScript no navegador. A experiência foi organizada em duas camadas: uma coleção editorial de ambientes prontos para inspiração e uma configuração guiada baseada em formatos pré-moldados. O estado do configurador é mantido em memória e em `localStorage`; o resumo pode ser compartilhado via WhatsApp.

## Movimento de design

**Quiet luxury editorial**: uma direção inspirada em arquitetura contemporânea, catálogos de interiores e materiais naturais. A interface trata cada ambiente como peça de portfólio antes de pedir qualquer decisão ao visitante.

## Princípios

- **Inspiração antes da escolha**: o cliente vê o valor da solução antes de personalizar.
- **Materialidade**: superfícies, veios e luz têm protagonismo.
- **Orientação simples**: projetos prontos funcionam como ponto de partida.
- **Conversão elegante**: cada etapa tem um próximo passo claro, sem pressão.

## Estrutura de experiência

`Hero → Explorar ambientes → Filtrar coleção → Abrir detalhes → Personalizar ideia → Configurador guiado → WhatsApp`.

## Layout e interação

A coleção usa cartões editoriais em tamanhos alternados, hotspots discretos e modal de detalhes. O configurador usa passos curtos, opções visuais e preview ao vivo. Animações são suaves: reveal por IntersectionObserver, transições de material, microinterações de seleção e feedback por toast. Tudo respeita `prefers-reduced-motion`.

## Tipografia

Display: `Cormorant Garamond`, para títulos e frases de posicionamento. Interface: `Manrope`, para navegação, labels, números e CTAs.

## Essência da marca

Móveis planejados de MDF que transformam medidas reais em ambientes com presença — para pessoas que valorizam projeto, acabamento e calma na decisão. **Precisa, acolhedora, autoral.**

## Voz

A marca fala como uma consultora de interiores experiente: clara, sensorial e segura.

- “Veja o que podemos criar.”
- “Uma boa base. O seu jeito.”
- “Você escolhe a ideia. A gente cuida do resto.”
