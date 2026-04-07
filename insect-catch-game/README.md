# Projeto 28/50: Catch The Insect

Um jogo interativo de navegador focado em manipulação dinâmica de elementos e mecânicas de tempo.

## Descrição

Este projeto implementa um mini-jogo onde o usuário escolhe um inseto e tenta capturá-lo clicando sobre ele. A cada captura, a pontuação aumenta e novos insetos são gerados em locais aleatórios com rotações variadas, criando uma progressão de dificuldade infinita. O sistema utiliza transições de tela baseadas em classes CSS para criar uma experiência fluida de menu e gameplay.

## Tecnologias

- HTML5
- CSS3 (Animações de Escala, Transições de Margem e Fontes Externas)
- JavaScript Vanilla (Manipulação de DOM, Timers e Lógica de Aleatoriedade)

## O que aprendi

- Gestão de Telas: Uso de margens negativas (vh) para transicionar entre diferentes estados da aplicação (Menu, Seleção e Jogo).
- Manipulação Dinâmica: Criação e remoção de nós do DOM em tempo de execução para gerenciar entidades do jogo.
- Lógica de Tempo: Uso de setInterval para cronômetro e setTimeout para atrasar ações como a geração de novos inimigos.
- Coordenadas Dinâmicas: Cálculo de posicionamento randômico (Math.random) baseado nas dimensões da janela (window.innerWidth/Height) para manter elementos dentro do campo de visão.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
