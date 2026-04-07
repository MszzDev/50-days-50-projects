# Projeto 19/50: FAQ Collapse

Um componente de Perguntas Frequentes (FAQ) interativo que utiliza manipulação de classes do DOM para expandir e recolher conteúdos.

## Descrição

Este projeto demonstra a criação de um sistema de "accordion" simples, onde o usuário pode alternar a visibilidade das respostas clicando em um botão. O diferencial técnico está no uso de pseudo-elementos (::before e ::after) integrados com fontes de ícones externos para enriquecer o design visual sem a necessidade de imagens pesadas, além de uma lógica de JavaScript focada na navegação entre elementos pai e filho.

## Tecnologias

- HTML5
- CSS3 (Pseudo-elementos, Font Awesome Integration e Transições)
- JavaScript Vanilla (DOM Traversal e Class Toggling)

## O que aprendi

- DOM Traversal: Uso da propriedade parentNode para localizar e manipular o elemento container a partir de um evento disparado em um elemento filho.
- ClassList API: Utilização do método toggle para gerenciar estados binários (aberto/fechado) de forma eficiente.
- Pseudo-elementos com Font Awesome: Técnica para injetar ícones via CSS utilizando códigos unicode e definições de font-family.
- Hierarquia de Exibição: Controle de visibilidade de múltiplos elementos filhos (textos e ícones de botões) baseado em uma única classe aplicada ao elemento pai.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
