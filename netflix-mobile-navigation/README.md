# Projeto 33/50: Netflix Mobile Navigation

Uma navegação móvel de múltiplas camadas inspirada na estética e fluidez da interface da Netflix.

## Descrição

Este projeto foca na criação de um menu lateral (sidebar) que utiliza três camadas de cores diferentes (preto, vermelho e branco) deslizando em tempos sincronizados. O diferencial técnico é o uso estratégico de `transition-delay` no CSS, que permite que as camadas apareçam em uma ordem ao abrir e desapareçam na ordem inversa ao fechar, criando um efeito visual de profundidade e sofisticação.

## Tecnologias

- HTML5 (Estrutura de menus aninhados)
- CSS3 (Transformações, Transições e Delays em camadas)
- JavaScript Vanilla (Manipulação de classes em massa com forEach)

## O que aprendi

- Animações em Cascata: Como coordenar múltiplos elementos animados simultaneamente usando atrasos de transição diferenciados.
- Lógica de Inversão de Transição: Técnica para aplicar delays diferentes dependendo se a classe de visibilidade está sendo adicionada ou removida.
- Design de Componentes Mobile: Uso de posicionamento fixo e unidades de viewport (100vh) para garantir que o menu ocupe toda a altura da tela independentemente do dispositivo.
- Manipulação de NodeLists: Uso do querySelectorAll para aplicar mudanças de estado em múltiplos elementos de uma só vez.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
