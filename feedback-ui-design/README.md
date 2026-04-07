# Projeto 20/50: Feedback UI Design

Uma interface interativa de coleta de feedback que utiliza delegação de eventos para gerenciar seleções do usuário.

## Descrição

Este projeto demonstra a criação de um componente de avaliação (ratings) com emojis. O foco técnico principal está na implementação de Event Delegation, onde um único event listener no container pai gerencia as interações de todos os subelementos (imagens e textos). Ao finalizar a escolha, a interface é atualizada dinamicamente para exibir uma mensagem de agradecimento com o feedback selecionado.

## Tecnologias

- HTML5
- CSS3 (Flexbox e Design de Painel)
- JavaScript Vanilla (Event Delegation e Template Literals)

## O que aprendi

- Event Delegation: Otimização de performance ao evitar múltiplos listeners em elementos individuais, capturando o evento no elemento pai através do objeto event.target.
- DOM Traversal: Navegação entre elementos irmãos (nextElementSibling e previousElementSibling) para extrair valores de texto baseados no alvo do clique.
- Injeção de Template: Substituição completa de blocos de interface no DOM após uma ação de sucesso (envio do formulário).
- Design de Feedback Visual: Uso de estados ativos e transições de sombra (box-shadow) para guiar a experiência do usuário.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
