// Acessar produto pela Home
Cypress.Commands.add('acessarProduto', (nomeProduto) => {
  cy.contains('h3.name a', nomeProduto, { timeout: 15000 })
    .scrollIntoView()
    .click();
});

// Selecionar tamanho
Cypress.Commands.add('selecionarTamanho', (tamanho) => {
  cy.get(`.button-variable-item-${tamanho}`).click();
  cy.wait(2000)
});

// Selecionar cor
Cypress.Commands.add('selecionarCor', (cor) => {
  cy.get(`.button-variable-item-${cor}`).click();
    cy.wait(2000)
});

// Adicionar ao carrinho (botão COMPRAR)
Cypress.Commands.add('adicionarAoCarrinho', () => {
  cy.get('.single_add_to_cart_button').click();
});

// Acessar carrinho pelo link da mensagem
Cypress.Commands.add('acessarCarrinho', () => {
  cy.get('.woocommerce-message a', { timeout: 15000 })
    .contains('carrinho')
    .click();
});

// Validar item no carrinho
Cypress.Commands.add('validarProdutoNoCarrinho', (nomeProduto) => {
  cy.get('.product-name').should('contain.text', nomeProduto);
});

// Atualizar quantidade
Cypress.Commands.add('atualizarQuantidade', (qtd) => {
  cy.get('.input-text.qty.text').clear().type(qtd);
  cy.get('[name="update_cart"]').click();
});

// Remover produto do carrinho
Cypress.Commands.add('removerProduto', () => {
  cy.get('.product-remove a').click();
});
