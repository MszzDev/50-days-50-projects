# Projeto 43/50: Scroll Animation

Um sistema de animação sob demanda que utiliza a posição do scroll para disparar transições visuais em elementos da interface.

## Descrição

Este projeto demonstra como criar uma experiência de navegação dinâmica onde os elementos (cards) surgem lateralmente conforme o usuário desce a página. A lógica utiliza o cálculo da janela de visualização (viewport) para determinar o momento exato em que um elemento deve se tornar visível, alternando as direções de entrada entre esquerda e direita para criar um layout em zig-zag fluido.

## Tecnologias

- HTML5
- CSS3 (Transitions, Transforms, Pseudo-classes nth-of-type)
- JavaScript Vanilla (window scroll events e getBoundingClientRect)

## O que aprendi

- Geometria da Viewport: Uso do método getBoundingClientRect() para obter coordenadas em tempo real de elementos durante a rolagem.
- Gatilhos Dinâmicos: Implementação de uma linha de "trigger" baseada em percentual da altura da janela (window.innerHeight) para otimizar o timing da animação.
- Gerenciamento de Overflow: Importância do overflow-x: hidden para lidar com elementos posicionados artificialmente fora da área visível.
- Estética de Layout Alternado: Uso de seletores CSS (:nth-of-type(even)) para criar variações automáticas na animação de elementos repetidos.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 86% do objetivo total.
