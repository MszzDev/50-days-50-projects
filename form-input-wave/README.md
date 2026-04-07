# Projeto 21/50: Form Input Wave

Uma interface de formulário de login com animações de rótulo dinâmicas processadas via JavaScript.

## Descrição

Este projeto foca na criação de uma experiência de usuário (UX) interativa para campos de entrada de dados. Ao focar em um campo ou preenchê-lo, o rótulo executa um movimento de "onda" ascendente. A técnica principal consiste em decompor o texto do label em caracteres individuais e aplicar atrasos de transição incrementais a cada um através do JavaScript, criando um efeito visual fluido sem a necessidade de bibliotecas externas.

## Tecnologias

- HTML5
- CSS3 (Pseudo-classes :focus e :valid, e Transições com cubic-bezier)
- JavaScript Vanilla (Manipulação de Arrays e Strings)

## O que aprendi

- Automação de DOM: Uso dos métodos split e map para gerar estruturas HTML complexas de forma programática.
- Lógica de Transição: Aplicação de estilos inline dinâmicos (transition-delay) para criar sequenciamento em animações de elementos irmãos.
- Pseudo-classes Estruturais: Utilização do seletor de irmão geral (~) combinado com :valid para manter o estado da animação mesmo após o campo perder o foco, desde que contenha dados.
- Acessibilidade Visual: Uso de pointer-events: none para garantir que elementos decorativos posicionados sobre campos de formulário não interfiram na interatividade do usuário.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
