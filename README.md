# projeto-saucedemo

Projeto de automação de testes com Cypress e XPath na plataforma Sauce Demo.

## Objetivo

Praticar automação de testes de interface, aplicando localizadores em XPath e organizando os cenários de forma reutilizável.

## Ferramentas

- Cypress
- XPath
- JavaScript
- Node.js

## Estrutura

- `cypress/` — testes e configuração dos cenários
- `cypress.config.js` — configuração do Cypress
- `package.json` — dependências e scripts

## Cenários cobertos

- Login com utilizador válido
- Login com utilizador inválido
- Fluxo de compra de um produto

## Como executar

1. Instalar as dependências: `npm install`
2. Abrir o Cypress: `npx cypress open`
3. Executar os testes em modo headless: `npx cypress run`

## Aprendizados

- Seleção de elementos com XPath em aplicações web
- Organização de testes automatizados
- Registo e leitura de evidências de execução
