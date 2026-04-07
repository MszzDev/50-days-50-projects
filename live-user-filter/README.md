# Projeto 30/50: Live User Filter

Uma aplicação de busca em tempo real que consome dados de uma API externa e permite filtragem instantânea por nome ou localização.

## Descrição

Este projeto demonstra a implementação de um sistema de busca dinâmica. Ao carregar a página, 50 perfis aleatórios são buscados da API 'randomuser.me' e renderizados no DOM. O diferencial técnico reside no armazenamento dessas referências em um array global, o que permite que a filtragem ocorra inteiramente no lado do cliente (client-side) de forma instantânea, sem a necessidade de novas requisições ao servidor enquanto o usuário digita.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Custom Scrollbars e Design de Cards)
- JavaScript Vanilla (Async/Await, Fetch API e Array Methods)

## O que aprendi

- Gestão de Cache em Memória: Uso de um array para armazenar referências de elementos do DOM (listItems), otimizando a performance do filtro.
- Eventos de Input: Diferença entre eventos de clique e eventos de entrada em tempo real para busca instantânea.
- Manipulação de Strings: Uso de toLowerCase() e includes() para realizar buscas flexíveis e case-insensitive.
- UX de Carregamento: Implementação de estados visuais temporários enquanto os dados assíncronos são processados.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto marca a conclusão de 60% do objetivo total.
