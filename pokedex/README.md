# Projeto 37/50: Pokedex

Uma enciclopédia interativa de Pokémon que consome dados da PokeAPI e estiliza cards dinamicamente baseados em tipos e atributos.

## Descrição

Este projeto foca na integração de APIs REST com renderização em massa no DOM. A aplicação busca informações dos primeiros 150 Pokémon, processa seus tipos para aplicar esquemas de cores específicos e formata dados brutos (como IDs e nomes) para uma exibição amigável ao usuário. É um estudo prático sobre programação assíncrona sequencial e manipulação dinâmica de estilos CSS via JavaScript.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Gradientes e Design de Cards)
- JavaScript Vanilla (Async/Await, Fetch API, Map/Find Array Methods)
- PokeAPI (Fonte de dados externa)

## O que aprendi

- Programação Assíncrona em Loops: Uso de await dentro de um loop for para garantir a ordem de carregamento dos dados.
- Formatação de Strings: Implementação do método padStart(3, '0') para padronização visual de identificadores numéricos.
- Mapeamento de Dados para Estilo: Criação de um objeto de referência (colors) para vincular dados lógicos da API a propriedades visuais do CSS.
- Renderização de Componentes: Técnica de criação de templates HTML dinâmicos inseridos via innerHTML para reduzir a complexidade de criação manual de nós.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
