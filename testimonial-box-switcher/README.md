# Projeto 48/50: Testimonial Box Switcher

Um carrossel de depoimentos automatizado com indicador visual de progresso e transição sincronizada.

## Descrição

Este projeto demonstra a sincronização entre lógica JavaScript e animações CSS. Ele utiliza um `setInterval` para alternar entre diferentes depoimentos armazenados em um array de objetos, enquanto uma `progress-bar` no topo do container utiliza `@keyframes` para fornecer um feedback visual do tempo restante até a próxima transição. O design é responsivo e focado em legibilidade.

## Tecnologias

- HTML5
- CSS3 (Animations, Flexbox, Keyframes e Media Queries)
- JavaScript Vanilla (setInterval, Array Desctructuring e DOM Manipulation)

## O que aprendi

- Sincronização de Timers: Como alinhar a duração de uma animação CSS (`grow 10s`) com a execução de uma função JavaScript (`setInterval 10000ms`).
- Transform-Origin: Uso de `transform-origin: left` para garantir que o escalonamento horizontal da barra de progresso ocorra a partir do ponto inicial correto.
- Gestão de Estados de UI: Implementação de um carrossel que reinicia automaticamente (`idx = 0`) para criar um loop infinito de conteúdo.
- Otimização de Imagens: Uso de `object-fit: cover` para manter a proporção de fotos de perfis dinâmicas dentro de um formato circular fixo.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
