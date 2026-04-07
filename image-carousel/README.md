# Projeto 26/50: Image Carousel

Um carrossel de imagens automatizado com suporte a navegação manual e transições suaves.

## Descrição

Este projeto implementa um componente de galeria onde as imagens deslizam horizontalmente. O sistema utiliza um temporizador para alternar as imagens automaticamente a cada dois segundos, mas permite que o usuário assuma o controle através de botões de navegação. Um diferencial técnico importante é a lógica de reinicialização do intervalo, que garante uma experiência de usuário fluida ao resetar o ciclo automático após cada interação manual.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Object-fit e Transições de Transform)
- JavaScript Vanilla (setInterval/clearInterval e Manipulação de Estilos Dinâmicos)

## O que aprendi

- Gerenciamento de Intervalos: Uso de setInterval para automação e clearInterval para evitar conflitos de execução em interações manuais.
- Lógica de Carrossel Infinito: Implementação de índices circulares que resetam ao atingir os limites do array de imagens.
- Manipulação de Transform: Uso de translateX combinado com unidades de pixel calculadas dinamicamente para mover elementos no eixo X.
- CSS Object-fit: Técnica para manter a proporção visual de imagens externas dentro de containers de tamanho fixo.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
