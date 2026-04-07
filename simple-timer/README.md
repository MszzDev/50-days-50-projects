# Projeto 44/50: Simple Timer

Um cronômetro visual reativo que utiliza CSS Custom Properties e manipulação dinâmica do DOM para exibir o progresso do tempo.

## Descrição

Este projeto demonstra a sincronização entre lógica de tempo em JavaScript e representação visual avançada no CSS. O timer utiliza um gradiente cônico (`conic-gradient`) e um ponteiro rotativo que se atualizam a cada segundo, convertendo o tempo restante em graus de rotação. A interface é construída com Tailwind CSS, garantindo um design limpo e responsivo.

## Tecnologias

- HTML5
- CSS3 (Conic Gradients, Custom Properties/Variables e CSS Transforms)
- Tailwind CSS (Estilização baseada em utilitários)
- JavaScript Vanilla (setInterval, setProperty e manipulação de classes)

## O que aprendi

- CSS Variables & JS: Como utilizar `root.style.setProperty` para passar valores calculados no script diretamente para o motor de renderização do CSS.
- Geometria em UI: Aplicação de cálculos matemáticos para mapear uma escala de tempo (segundos) para uma escala geométrica (graus de um círculo).
- Padronização de Dados: Uso de `padStart` para garantir que a exibição do tempo mantenha o formato padrão de relógio (00:00).
- Gestão de Estados de Animação: Sincronização entre múltiplos elementos visuais (texto, gradiente de fundo e ponteiro) a partir de uma única variável de controle.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 88% do objetivo total.
