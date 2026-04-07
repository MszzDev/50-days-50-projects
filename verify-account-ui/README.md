# Projeto Extra: Verify Account UI

Uma interface de verificação de conta com seis dígitos e navegação automática de foco.

## Descrição

Este projeto foca na Experiência do Usuário (UX) aplicada a fluxos de segurança (2FA). A aplicação utiliza JavaScript para monitorar eventos de teclado e gerenciar o foco entre múltiplos inputs de forma fluida. Ao digitar um número, o foco salta automaticamente para o próximo campo; ao pressionar Backspace, o foco retorna ao campo anterior, facilitando a correção de erros sem a necessidade de cliques manuais.

## Tecnologias

- HTML5 (Campos de entrada do tipo Number)
- CSS3 (Flexbox, Media Queries e pseudo-classes :valid)
- JavaScript Vanilla (NodeLists, Event Listeners de Teclado e Focus Management)

## O que aprendi

- Gerenciamento de Foco: Uso do método .focus() para criar um fluxo de digitação contínuo entre elementos separados.
- Captura de Eventos de Teclado: Diferenciação entre entradas numéricas e teclas de comando (Backspace) para ditar a direção do foco.
- Tratamento de Estilo Dinâmico: Uso da pseudo-classe :valid no CSS para fornecer feedback visual instantâneo quando um campo é preenchido corretamente.
- Otimização de UI: Remoção de elementos nativos do navegador (spin-buttons e caret) para criar uma estética personalizada e focada no conteúdo.

---

Projeto extra desenvolvido para complementar o portfólio de 50 projetos.
