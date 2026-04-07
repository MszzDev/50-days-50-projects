# Projeto 24/50: Hidden Search Widget

Um componente de busca expansível que otimiza o espaço da interface através de transições suaves e foco automático.

## Descrição

Este projeto demonstra a criação de um widget de busca dinâmico. O campo de entrada permanece oculto sob um botão de ícone até que o usuário interaja com ele. Ao clicar, o container expande sua largura e desloca o botão lateralmente utilizando transformações CSS. O foco programático no elemento de entrada garante que a experiência do usuário seja imediata e fluida.

## Tecnologias

- HTML5
- CSS3 (Transitions, Transform e Flexbox)
- JavaScript Vanilla (ClassList API e DOM Focus)

## O que aprendi

- Foco Programático: Uso do método input.focus() para melhorar a acessibilidade e agilizar a interação do usuário logo após a ativação de um elemento.
- Transições Sincronizadas: Coordenação entre a largura (width) de um elemento e o deslocamento (translateX) de outro para manter a coesão visual.
- Posicionamento Absoluto: Utilização de elementos sobrepostos dentro de um container relativo para criar efeitos de "revelação" de conteúdo.
- UX de Minimalismo: Aplicação do conceito de interfaces ocultas que só ocupam espaço quando solicitadas pelo usuário.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
