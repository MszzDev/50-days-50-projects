# Projeto 45/50: Sound Board

Uma mesa de som interativa que gerencia múltiplos arquivos de áudio através de controles gerados dinamicamente via JavaScript.

## Descrição

Este projeto foca no uso da HTML5 Media API para controlar a reprodução de áudio no navegador. A aplicação gera automaticamente botões para cada arquivo de som disponível e implementa uma lógica de gerenciamento de estado para garantir que apenas um áudio seja reproduzido por vez. É um excelente estudo sobre manipulação do DOM e controle de fluxo de mídia assíncrona.

## Tecnologias

- HTML5 (Audio Tags)
- CSS3 (Flexbox e Design de Botões)
- JavaScript Vanilla (Media API, document.createElement e forEach)

## O que aprendi

- Media API Control: Uso dos métodos `.play()` e `.pause()` para interagir com elementos de áudio.
- Reset de Estado: Implementação da propriedade `currentTime = 0` para simular a parada (stop) de um áudio, já que navegadores não possuem um método nativo para isso.
- Injeção Dinâmica: Criação de interfaces baseadas em arrays de dados, facilitando a escalabilidade do projeto (adicionar novos sons requer apenas atualizar o array).
- Gestão de Concorrência: Desenvolvimento de funções de limpeza para evitar a sobreposição de áudios e garantir uma experiência de usuário limpa.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 90% do objetivo total.
