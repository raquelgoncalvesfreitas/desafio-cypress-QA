describe('Fluxo de Carrinho - EBAC Loja', () => {

  beforeEach(() => {
    cy.visit('/', { failOnStatusCode: false, timeout: 60000 });
  });

  it('Adicionar produto ao carrinho', () => {
    cy.acessarProduto('Ingrid Running Jacket')
    cy.selecionarTamanho('M')
    cy.selecionarCor('White')
    cy.adicionarAoCarrinho()
    cy.acessarCarrinho()
    cy.validarProdutoNoCarrinho('Ingrid Running Jacket')
  });

  it('Atualizar quantidade no carrinho', () => {
    cy.acessarProduto('Ingrid Running Jacket')
    cy.selecionarTamanho('M')
    cy.selecionarCor('White')
    cy.adicionarAoCarrinho()
    cy.acessarCarrinho()
    cy.atualizarQuantidade(3)
    cy.get('.input-text.qty.text').should('have.value', '3')
  });

  it('Remover item do carrinho', () => {
    cy.acessarProduto('Ingrid Running Jacket')
    cy.selecionarTamanho('M')
    cy.selecionarCor('White')
    cy.adicionarAoCarrinho()
    cy.acessarCarrinho()
    cy.removerProduto()
    cy.get('.cart-empty').should('contain', 'Seu carrinho está vazio')
  });

});
