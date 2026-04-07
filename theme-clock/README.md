# Projeto 49/50: Theme Clock

Um relógio analógico e digital funcional com suporte a modo escuro (Dark Mode) e atualizações em tempo real.

## Descrição

Este projeto foca na manipulação do tempo via objeto Date() do JavaScript e na sua representação visual através de transformações CSS. A aplicação converte horas, minutos e segundos em graus de rotação para os ponteiros analógicos usando uma função de escala matemática. Além disso, implementa um sistema de temas dinâmico que altera as variáveis de cor (CSS Variables) da aplicação através de uma classe controlada pelo JavaScript.

## Tecnologias

- HTML5
- CSS3 (Variables, Transforms, Transitions e Flexbox)
- JavaScript Vanilla (Date Object, setInterval e Math Mapping)

## O que aprendi

- Mapeamento de Domínio (Scaling): Implementação de lógica matemática para traduzir unidades de tempo em coordenadas espaciais (graus).
- CSS Variables for Theming: Uso de variáveis globais para alternar entre estados visuais (Claro/Escuro) de forma centralizada e eficiente.
- Transform-Origin: Controle preciso do ponto de ancoragem de rotação para elementos do tipo 'agulha' (needles).
- Ciclo de Vida de Tempo: Uso de setInterval para manter a interface sincronizada com o relógio do sistema operacional a cada segundo.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 98% do objetivo total.
