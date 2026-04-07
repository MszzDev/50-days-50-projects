# Projeto 13/50: Vertical Slider

Um carrossel vertical de tela cheia com um efeito de deslizamento sincronizado e oposto entre texto e imagem.

## Descrição

Este projeto implementa um slider onde a tela é dividida em duas colunas (35% texto, 65% imagem). O desafio técnico consiste em sincronizar o movimento das duas colunas em direções opostas: enquanto a coluna de imagens sobe, a coluna de texto desce, mantendo o par correspondente sempre visível na área de visualização (viewport).

## Tecnologias

- HTML5
- CSS3 (Flexbox, Posicionamento Absoluto e Transições)
- JavaScript Vanilla (Cálculo de altura de viewport e manipulação de `translateY`)

## O que aprendi

- **Lógica de Inversão:** Como organizar o DOM para que um dos lados comece no índice final e se mova na direção contrária ao outro.
- **clientHeight:** Utilização da altura dinâmica do container para calcular o deslocamento exato em pixels.
- **Layout Responsivo com VH:** Uso de `100vh` para garantir que o componente ocupe exatamente a altura da tela, independentemente do dispositivo.

---

_Projeto desenvolvido como parte do desafio de 50 projetos front-end._
