# Automação de testes web — Cypress e XPath

Projeto de automação de testes de interface na plataforma Sauce Demo, desenvolvido durante os estudos de QA com XPath.

## Objetivo

Praticar automação de testes de login, aplicando localizadores em XPath e validando o comportamento da aplicação em cenários válidos e inválidos.

## Ferramentas

- Cypress 16
- cypress-xpath
- JavaScript
- Node.js

## Estrutura

- `cypress/e2e/tarefadecasa.cy.js` — cenários de teste
- `cypress/support/commands.js` — comandos de apoio
- `cypress.config.js` — configuração do Cypress
- `package.json` — dependências do projeto

## Cenários cobertos

- Login com credenciais válidas: valida o redirecionamento para `inventory.html` e o título "Products"
- Login com username inválido: valida a mensagem de erro apresentada

## Pré-requisitos

- Node.js instalado
- Credenciais de demonstração do Sauce Demo (`standard_user` / `secret_sauce`)

## Como executar

1. Instalar as dependências: `npm install`
2. Abrir o Cypress em modo interativo: `npx cypress open`
3. Executar os testes em modo headless: `npx cypress run`

## Aprendizados

- Seleção de elementos com XPath em aplicações web
- Organização de cenários de teste com `describe`, `it` e `beforeEach`
- Validação de URL, título e visibilidade de elementos
