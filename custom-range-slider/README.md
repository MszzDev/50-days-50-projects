# Projeto 10/50: Custom Range Slider

Um seletor numérico deslizante totalmente customizado com um label dinâmico que segue o marcador em tempo real.

## Descrição

Este projeto resolve um problema comum de UI: posicionar um elemento flutuante exatamente sobre o "thumb" de um input range. Como a largura do marcador e as bordas do componente variam, o projeto utiliza uma função de mapeamento matemático (scale) para garantir que o label esteja sempre centralizado, independentemente do valor selecionado.

## Tecnologias

- HTML5
- CSS3 (Customização de pseudo-elementos de formulário)
- JavaScript Vanilla (Cálculos dinâmicos e manipulação de estilos computados)

## O que aprendi

- **getComputedStyle:** Como extrair valores reais de CSS que não estão definidos inline.
- **Matemática de Interface:** Cálculo de posicionamento relativo combinando larguras fixas e variáveis.
- **Cross-browser Styling:** Uso de prefixos como `::-webkit-slider-runnable-track` e `::-moz-range-track` para padronizar a aparência de inputs em diferentes motores de renderização.

---

_Projeto desenvolvido como parte do desafio de 50 projetos front-end._
