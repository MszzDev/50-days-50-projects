# Projeto 42/50: Rotating Navigation

Uma interface de navegação inovadora que utiliza transformações 2D para rotacionar o conteúdo principal e revelar um menu lateral.

## Descrição

Este projeto demonstra o uso avançado da propriedade `transform` do CSS. Ao acionar o menu, o container principal da página rotaciona em torno de seu eixo superior esquerdo, enquanto um menu circular no canto da tela gira para alternar entre os ícones de abertura e fechamento. Simultaneamente, os itens de navegação deslizam para dentro da tela com atrasos progressivos, criando uma experiência de usuário dinâmica e moderna.

## Tecnologias

- HTML5
- CSS3 (Transform-origin, Transitions e Seletores de Irmão)
- JavaScript Vanilla (Manipulação de Classes de Estado)

## O que aprendi

- Transform Origin: Como alterar o ponto de ancoragem de uma rotação para criar efeitos de "tombo" ou "balanço".
- Coordenação de Animações: Sincronização de múltiplos elementos (container, botões e lista) através de uma única classe de estado aplicada a um elemento pai.
- Efeito de Cascata: Uso de seletores de irmão (`+`) e `transform: translateX` com valores diferentes para criar uma entrada escalonada dos itens de menu.
- Controle de Overflow: Importância do `overflow-x: hidden` no body para manter a integridade do layout durante transformações que projetam elementos para fora da área visível.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 84% do objetivo total.
