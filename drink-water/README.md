# Projeto 16/50: Drink Water

Uma aplicação interativa para monitoramento de hidratação diária com visualização de progresso em tempo real.

## Descrição

Este projeto demonstra a sincronização de múltiplos componentes da interface a partir de um estado centralizado. Ao selecionar copos individuais de 250ml, o sistema calcula automaticamente a porcentagem preenchida, o volume restante em litros e atualiza as dimensões visuais do container principal. É um excelente exercício de manipulação de DOM e lógica matemática aplicada à UI.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Variáveis CSS e Transições de altura)
- JavaScript Vanilla (NodeLists, Event Listeners e Lógica Condicional)

## O que aprendi

- Sincronização de Componentes: Como atualizar diferentes partes da interface (texto de litros e altura da div de porcentagem) com base em uma única ação do usuário.
- Lógica de Seleção em Massa: Implementação de um loop que preenche todos os itens anteriores ao índice clicado e gerencia a desmarcação do último item.
- Unidades de Medida e CSS: Uso de pixels fixos combinados com cálculos de proporção (frações do total) para animar o crescimento do preenchimento visual.
- Tratamento de Estados Limite: Gerenciamento da visibilidade de elementos quando o progresso está em 0% ou 100%.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
