# Projeto 07/50: Blurry Loading

Um efeito de carregamento dinâmico que combina contagem numérica com manipulação visual de filtros e opacidade.

## Descrição

Este projeto utiliza JavaScript para criar uma animação de "foco progressivo". Enquanto a porcentagem de carregamento sobe de 0 a 100, a imagem de fundo perde o desfoque (blur) e o texto central desaparece suavemente.

## Tecnologias

- HTML5
- CSS3 (Filtros de desfoque e Posicionamento Absoluto)
- JavaScript Vanilla (Intervalos e Mapeamento Numérico)

## O que aprendi

- **Lógica de Mapeamento (Scaling):** Implementação de uma função matemática para converter um intervalo de entrada (0-100) em diferentes intervalos de saída (opacidade e pixels).
- **CSS Filter:** Manipulação dinâmica da propriedade `filter: blur()` via DOM.
- **UX Design:** Uso de margens negativas e `calc()` para evitar o vazamento de bordas brancas geradas pelo efeito de desfoque em elementos de tela cheia.

---

_Projeto desenvolvido como parte do desafio de 50 projetos front-end._
