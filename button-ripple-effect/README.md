# Projeto 08/50: Button Ripple Effect

Um componente interativo de UI que recria o famoso efeito de "onda" (ripple) ao clicar em botões.

## Descrição

Este projeto demonstra como calcular a posição exata de um evento de clique em relação a um elemento específico no DOM. Ao clicar, o script gera um elemento visual dinâmico que se expande a partir do ponto de contato, utilizando animações CSS sincronizadas com a criação de elementos via JavaScript.

## Tecnologias

- HTML5
- CSS3 (Animações com `@keyframes` e Posicionamento Relativo/Absoluto)
- JavaScript Vanilla (Cálculo de Coordenadas e Manipulação do DOM)

## O que aprendi

- **Sistemas de Coordenadas:** Diferença entre `pageX/Y` (página) e a posição relativa do elemento (`offsetTop/Left`).
- **Gerenciamento de Memória no DOM:** Importância de remover elementos criados dinamicamente (`circle.remove()`) após o término da animação para manter a performance da aplicação.
- **Micro-interações:** Como pequenos feedbacks visuais melhoram drasticamente a percepção de interatividade do usuário.

---

_Projeto desenvolvido como parte do desafio de 50 projetos front-end._
