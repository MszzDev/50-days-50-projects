# Projeto 47/50: Sticky Navigation

Uma barra de navegação dinâmica que altera seu estilo visual (cores, altura e sombra) baseada na posição de rolagem da página.

## Descrição

Este projeto foca na melhoria da Experiência do Usuário (UX) através do gerenciamento dinâmico de classes de estado. Ao carregar, a navegação apresenta um estilo integrado à seção Hero. Conforme o usuário rola a página, o JavaScript detecta a profundidade do scroll e injeta uma classe 'active' que transforma a barra em uma versão compacta e de alto contraste, garantindo que o menu permaneça acessível e legível em qualquer ponto do site.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Fixed Positioning, Transitions e Pseudo-elementos)
- JavaScript Vanilla (window scroll events e offsetHeight)

## O que aprendi

- Sincronização Scroll/DOM: Uso da propriedade window.scrollY para disparar mudanças visuais baseadas em gatilhos numéricos precisos.
- Design Adaptativo: Técnica de reduzir paddings e alterar cores de fundo dinamicamente para economizar espaço em tela sem perder a funcionalidade.
- Camadas Visuais (Z-Index): Entendimento de como o empilhamento de elementos absolutos, fixos e relativos afeta a visibilidade de componentes fixos no topo.
- Micro-interações: Aplicação de transições (all 0.3s ease-in-out) para suavizar a troca entre os estados da navegação.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
