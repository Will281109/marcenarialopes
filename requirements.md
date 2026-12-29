# Requisitos do site Atelier Marcenaria

## Objectivo

Atualizar o site estático existente para que clientes possam explorar ideias de marcenaria por ambiente, compreender o processo e preparar um escopo de orçamento acessível em telemóvel e desktop.

## Requisitos funcionais

1. Manter página inicial, materioteca e seis páginas de ambientes existentes.
2. Usar navegação mobile compacta, acessível por teclado e com estado anunciado.
3. Permitir que carrosséis sejam controlados manualmente, pausados, navegados por teclado e utilizados sem animações quando o sistema prefere movimento reduzido.
4. Permitir que a escolha do ambiente, estilo e tom nas páginas de inspiração seja preservada ao abrir o configurador.
5. Configurador em quatro passos com um ou mais ambientes, dados de contacto e resumo técnico actualizados. Os passos e campos devem expor nomes, estado e validação acessíveis.
6. O cliente pode informar opcionalmente um limite ou referência de investimento para orientar a conversa; o site não calcula, valida ou promete preço a partir desse dado.
7. Não apresentar faixa monetária calculada com premissas genéricas. Explicar que o investimento será avaliado a partir do escopo.
7. Ao finalizar o formulário, enviar automaticamente o resumo para `lopex.willian@gmail.com` por endpoint externo de formulário, sem guardar os dados no site. Exibir confirmação de envio e oferecer WhatsApp como conversa imediata alternativa.
8. O WhatsApp abre para o número fornecido pelo proprietário: +55 61 99860-5511, em formato wa.me `5561998605511`. A mensagem é pré-preenchida com os dados necessários ao contacto.
9. Manter formulário e site funcionais sem servidor de aplicação próprio; o envio de e-mail pode utilizar um serviço externo gratuito ou previamente autorizado.
10. Corrigir erros de imagem, links, ficheiros obsoletos e erros de consola identificados na auditoria.
11. Apresentar com clareza duas portas de entrada comerciais: soluções essenciais mais acessíveis e composições autorais de maior investimento, sem inventar preços ou atribuir valores a imagens de inspiração.
12. Preservar no configurador, no resumo e na mensagem do WhatsApp o ponto de partida Essencial/Autoral escolhido na homepage; a escolha é orientativa e não calcula nem garante o preço final.
13. Facilitar a exploração dos seis ambientes com atalhos de navegação e rolagem normal, sem bloquear o movimento da pessoa.
14. Oferecer uma experiência 3D progressiva para cozinha e closet, com troca de ambiente, configuração, medidas aproximadas, quantidade paramétrica de módulos, acabamentos MDF, módulos/detalhes e visualização ao vivo no navegador. O MVP deve mostrar direção e complexidade do escopo, não prometer preço automático.
15. Usar o vídeo fornecido pelo proprietário como mídia principal da abertura da homepage, com reprodução silenciosa em loop, fallback visual e respeito à preferência por movimento reduzido.

## Requisitos visuais e de acessibilidade

- Preservar as fotografias, Cormorant Garamond, Inter e a paleta pedra/carvão/dourado, com modo escuro nocturno activado por defeito.
- Não criar scroll horizontal em 375, 768 e 1280 px.
- Manter alvos de toque apropriados, alternativa textual descritiva, indicador de foco e respeito por `prefers-reduced-motion`.
- Não bloquear nem controlar a rolagem.

## Limites

- Não inventar valores comerciais, localização, clientes, obras, depoimentos, prazo, garantia ou dados de contacto além do WhatsApp confirmado.
- Não substituir fotografias do proprietário nem os ficheiros originais.
- Não publicar a versão actualizada sem pedido explícito.

## Aceitação

- As páginas principais abrem sem erro de console ou recurso local em falta.
- Todas as variantes de estilo de cozinha carregam imagens.
- Os seis links de ambiente abrem o configurador com as escolhas preservadas.
- O menu mobile não ocupa uma coluna alta e fecha após a navegação.
- O resumo não contém estimativa monetária sem base validada e declara que não é guardado pelo site.
- O configurador 3D de cozinha e closet abre em rota própria, permite trocar ambiente, layout, medidas, quantidade de módulos, acabamento e detalhes, e identifica a direção do escopo sem inventar preço.
- O link wa.me usa `5561998605511` e transporta as escolhas para uma mensagem preenchida.
- A finalização tenta enviar automaticamente todas as informações para `lopex.willian@gmail.com`, informa o resultado ao cliente e oferece uma alternativa clara pelo WhatsApp.
- A navegação principal funciona com teclado e com movimento reduzido.
- Sem overflow horizontal nos três tamanhos definidos.
- O vídeo principal carrega pela rota pública, preserva a leitura do conteúdo sobreposto e pode ser substituído pelo fallback quando o movimento reduzido estiver ativo.

## Requisitos adicionados — Lavanderia

A nova página dedicada em `/paginas/lavanderia.html` segue o layout compartilhado das páginas de ambientes, mantém espanhol do Paraguai como idioma inicial e oferece português. Ela apresenta três soluções: Minimalista Compacta para apartamentos; Escandinava/Acolhedora com madeira, nichos e bancada de apoio; e Industrial/Alta Durabilidade para rotina pesada, tanque, gavetões e varal retrátil.

Cada solução oferece cinco tons selecionáveis, usando exatamente as quinze imagens de lavanderia fornecidas no repositório e exibindo o nome correspondente ao arquivo. A homepage inclui o filtro `Lavanderia` e o cartão da lavanderia imediatamente depois de Home office, com acesso direto à nova página.
