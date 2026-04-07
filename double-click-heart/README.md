# Projeto 12/50: Double Click Heart

Uma recriação da interação de "curtir" baseada em cliques duplos, comum em redes sociais como o Instagram.

## Descrição

Este projeto foca na detecção manual de eventos temporais e na manipulação espacial do DOM. Ao detectar dois cliques em um curto intervalo, o script calcula as coordenadas exatas do cursor para gerar uma animação de coração no ponto de contato, incrementando simultaneamente um contador de interações.

## Tecnologias

- HTML5 / CSS3 (Animações de escala e opacidade)
- JavaScript Vanilla (Lógica de data/hora e cálculo de coordenadas)
- Font Awesome (Ícones vetoriais)

## O que aprendi

- **Lógica de Tempo:** Como criar um listener de "double click" customizado usando `new Date().getTime()` para medir intervalos de milissegundos.
- **Coordenadas Relativas:** Diferença entre `clientX/Y` e o posicionamento absoluto dentro de um container relativo via `offsetLeft/Top`.
- **Micro-interações:** Uso de `@keyframes` para fornecer feedback visual imediato e satisfatório ao usuário.

---

_Projeto desenvolvido como parte da minha jornada de 50 projetos para portfólio._
