# Projeto 23/50: Good, Cheap, Fast

Uma interface de seleção baseada no trilema de gerenciamento de projetos, onde a lógica de software impede a seleção simultânea de três variáveis conflitantes.

## Descrição

Este projeto apresenta três interruptores (switches) customizados que representam as qualidades 'Bom', 'Barato' e 'Rápido'. O desafio técnico reside na implementação de uma lógica de exclusão mútua: o sistema permite que o usuário selecione no máximo duas opções. Caso a terceira seja ativada, o script desmarca automaticamente uma das opções anteriores com base em um conjunto de regras de precedência, garantindo a integridade do conceito de trilema.

## Tecnologias

- HTML5 (Checkboxes e Labels vinculados)
- CSS3 (Animações com Keyframes, Seletores de Irmão e Flexbox)
- JavaScript Vanilla (Lógica de Comparação de Estados)

## O que aprendi

- Lógica de Restrição de UI: Como utilizar condicionais para manter o estado da interface dentro de limites definidos pela regra de negócio.
- Estilização de Formulários: Técnica de ocultar elementos nativos (checkboxes) e utilizar pseudo-elementos ou elementos filhos vinculados para criar componentes visuais complexos (switches).
- Animações com Keyframes: Uso de transform e scale para criar micro-interações que conferem uma sensação de 'física' e elasticidade aos componentes.
- Gerenciamento de Referências: Uso de e.target para identificar qual elemento disparou o evento e aplicar a lógica de negócio específica para aquele gatilho.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
