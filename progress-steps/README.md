# Projeto 38/50: Progress Steps

Um componente de navegação de progresso dinâmico que utiliza sincronização de estado entre variáveis JavaScript e propriedades CSS.

## Descrição

Este projeto demonstra como criar um indicador de etapas (stepper) interativo. Através de uma lógica centralizada na função update(), o sistema coordena a ativação de elementos visuais (círculos), o cálculo percentual da largura da barra de progresso e o gerenciamento de permissões dos botões de controle (prev/next). É um estudo prático sobre manipulação de estilo inline e gerenciamento de NodeLists.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Pseudo-elementos e Variáveis CSS)
- JavaScript Vanilla (Gerenciamento de Estado e Lógica de Normalização)

## O que aprendi

- Sincronização de Estado: Uso de uma variável central (currentActive) para ditar o comportamento de múltiplos elementos no DOM simultaneamente.
- Cálculo Percentual Dinâmico: Implementação de lógica matemática para distribuir o preenchimento da barra de forma proporcional aos intervalos entre os passos.
- Gerenciamento de Atributos: Uso da propriedade disabled para prevenir ações inválidas do usuário baseadas no estado atual da aplicação.
- Pseudo-elementos Estruturais: Utilização do ::before para criar elementos de fundo decorativos sem adicionar nós desnecessários ao HTML.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
