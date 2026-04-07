# Projeto 35/50: Password Generator

Uma ferramenta funcional para geração de senhas seguras com critérios personalizáveis e integração com a área de transferência.

## Descrição

Este projeto foca na manipulação de dados em nível de caractere para criar strings aleatórias baseadas em requisitos de segurança (letras maiúsculas, minúsculas, números e símbolos). O diferencial técnico reside no uso de métodos nativos do JavaScript para acessar a tabela ASCII e na implementação da Clipboard API para facilitar a usabilidade do usuário.

## Tecnologias

- HTML5 (Inputs de número e checkbox)
- CSS3 (Flexbox e Posicionamento Absoluto)
- JavaScript Vanilla (String.fromCharCode, Clipboard API, Filtros de Array)

## O que aprendi

- Manipulação de ASCII: Uso do método String.fromCharCode() para gerar caracteres de forma programática através de intervalos numéricos.
- Lógica de Filtragem de Objetos: Como transformar estados de checkbox em um array de funções ativas para iterar sobre a geração da senha.
- Clipboard API: Implementação de navigator.clipboard.writeText para interagir com o sistema operacional e permitir a cópia de conteúdo.
- Estrutura de Funções Modulares: Organização de pequenos geradores independentes que são consumidos por uma função centralizadora (generatePassword).

---

Projeto desenvolvido como parte do desafio de 50 projetos para portfólio. Este projeto representa a conclusão de 70% do objetivo total.
