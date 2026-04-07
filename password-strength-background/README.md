# Projeto 36/50: Password Strength Background

Uma interface de login interativa que utiliza filtros de desfoque CSS progressivos para indicar a força da senha.

## Descrição

Este projeto explora a relação entre dados de entrada do usuário e estilos visuais dinâmicos. Ao digitar uma senha, o JavaScript calcula o comprimento da string e reduz proporcionalmente o filtro 'blur' da imagem de fundo. Quanto mais longa a senha, mais nítida a imagem se torna, proporcionando um feedback visual imediato sobre o nível de preenchimento do campo de segurança.

## Tecnologias

- HTML5
- CSS3 (Filtros de Desfoque e Posicionamento Absoluto)
- Tailwind CSS (Estilização de Componentes)
- JavaScript Vanilla (Manipulação de Estilo In-line e Eventos de Input)

## O que aprendi

- Filtros CSS Dinâmicos: Uso da propriedade filter: blur() para criar efeitos de profundidade controlados via script.
- Lógica Matemática em UI: Aplicação de fórmulas simples (20 - length \* 2) para mapear o comportamento de propriedades CSS.
- UX de Feedback Visual: Implementação de formas não convencionais de indicar progresso ou segurança ao usuário.
- Integração com Tailwind: Utilização de frameworks de utilidade CSS em conjunto com estilos personalizados para acelerar o desenvolvimento.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
