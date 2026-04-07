# Projeto 22/50: GitHub Profiles

Uma aplicação de busca de perfis do GitHub que consome dados em tempo real através da API oficial utilizando a biblioteca Axios.

## Descrição

Este projeto permite buscar informações detalhadas de qualquer usuário do GitHub, exibindo avatar, bio, estatísticas (seguidores, seguindo e quantidade de repositórios) e os cinco repositórios criados mais recentemente. O sistema lida com estados de sucesso e erro (como usuários não encontrados) através de uma interface moderna e responsiva.

## Tecnologias

- HTML5
- CSS3 (Flexbox e Media Queries)
- JavaScript Vanilla (Async/Await)
- Axios (Cliente HTTP para requisições externas)
- GitHub API

## O que aprendi

- Consumo de APIs REST: Implementação de chamadas assíncronas encadeadas para obter diferentes conjuntos de dados (usuário e repositórios).
- Axios vs Fetch: Uso de uma biblioteca externa para simplificar o tratamento de erros e a conversão automática de dados para JSON.
- Tratamento de Exceções: Uso de blocos try/catch para gerenciar erros de rede e códigos de status HTTP (como o 404 Not Found).
- Manipulação Avançada de Arrays: Uso do método slice para limitar a quantidade de elementos exibidos dinamicamente na interface.
- Estrutura de UI Assíncrona: Criação de funções específicas para renderizar estados de carregamento, erro e dados reais.

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio.
