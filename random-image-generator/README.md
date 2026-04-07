# Projeto 41/50: Random Image Feed

Uma galeria dinâmica que gera e renderiza imagens aleatórias em massa utilizando a API do Unsplash.

## Descrição

Este projeto foca na manipulação programática do DOM para criar uma interface visualmente rica. O script gera automaticamente um conjunto de elementos de imagem, atribuindo URLs dinâmicas que incluem dimensões aleatórias. Essa técnica é utilizada para "burlar" o cache do navegador e garantir que cada quadro da galeria exiba uma foto diferente, criando um feed infinito e variado.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Object-fit e Design Responsivo)
- JavaScript Vanilla (Loops, Math.random e Manipulação de Elementos)

## O que aprendi

- Geração de Conteúdo Dinâmico: Uso do loop for e document.createElement para popular a interface sem necessidade de codificação manual no HTML.
- Parametrização de URL: Como utilizar Template Literals para construir caminhos de imagem que alteram o comportamento da API externa.
- Lógica de Cache: Entendimento de como variações mínimas nos parâmetros de uma requisição GET podem forçar a entrega de novos recursos.
- Estilização de Mídia: Aplicação de object-fit: cover para manter a integridade visual de imagens com diferentes proporções originais dentro de um grid fixo.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 82% do objetivo total.
