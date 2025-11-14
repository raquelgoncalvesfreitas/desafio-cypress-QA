🛒 Desafio Cypress – EBAC Loja

Automação de testes E2E do fluxo de carrinho na loja de demonstração da EBAC.
Os testes foram desenvolvidos com Cypress 13, seguindo boas práticas e utilizando Custom Commands para reutilização de código.

🚀 Cenários Automatizados

✔ Adicionar produto ao carrinho

Fluxo completo selecionando tamanho, cor e validando inclusão.

✔ Atualizar quantidade no carrinho

Valida atualização e recálculo do item no carrinho.

✔ Remover item do carrinho

Valida comportamento ao excluir o produto e carrinho vazio.

📁 Estrutura do Projeto

cypress/

  ├── e2e/

  │     └── carrinho.cy.js

  ├── fixtures/

  ├── support/

        ├── commands.js

        └── e2e.js

cypress.config.js

package.json

README.md

🛠 Instalação
1. Criar o package.json
npm init -y

2. Instalar dependências
npm install

3. Instalar Cypress
npm install cypress --save-dev

▶️ Execução dos Testes
Modo interativo
npx cypress open

Modo headless
npx cypress run

🌐 Site testado

http://lojaebac.ebaconline.art.br/