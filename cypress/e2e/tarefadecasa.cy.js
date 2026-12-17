//Cenário de testes
describe('Login', () => {
  
  //Pré Requisito
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  //Caso de testes
  it('Login com credenciais válidas', () => {
    // Preencher username
    cy.get("#user-name").should('be.visible').type("standard_user")
    
    // Preencher senha
    cy.get("#password").should('be.visible').type("secret_sauce")
    
    //Clicar no botão login
    cy.get("#login-button").should('be.visible').click()
    
    // Validar URL e título da página de produtos
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')
    cy.get('.title').should('have.text', 'Products')
  })

  //Caso de testes
  it('Login com username inválido', () => {
    //Preencher username
    cy.get("#user-name").type("maria") 

    //Preencher senha
    cy.get("#password").type("secret_sauce")

    //Clicar no botão login
    cy.get("#login-button").click()

    // Validar mensagem de erro de credenciais
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Username and password do not match any user in this service')
  })

  //Caso de testes
  it('Login com senha inválida', () => {
    //Preencher username
    cy.get("#user-name").type("standard_user")

    //Preencher senha inválida
    cy.get("#password").type("joaquim")

    //Clicar no botão login
    cy.get("#login-button").click()

    // Validar mensagem de erro e de credenciais
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Username and password do not match any user in this service')
  })

  //Caso de testes
  it('Login com senha vazia', () => {
    //Preencher username
    cy.get("#user-name").type("standard_user")

    //Senha permanece vazia

    //Clicar no botão login
    cy.get("#login-button").click()

    // Validar mensagem de erro de senha obrigatória
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Password is required')
  })

}) 


//Cenário de testes
describe('Add to card', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })

  //Caso de testes
  it('Adicionar um item ao carrinho', () => {
    //Clicar em add to cart
    cy.xpath('//*[@id="add-to-cart-sauce-labs-backpack"]').click()

    // Validar se o ícone do carrinho mostra "1" e se o botão mudou para "Remove"
    cy.get('.shopping_cart_badge').should('be.visible').and('have.text', '1')
    cy.xpath("//button[@id='remove-sauce-labs-backpack']").should('be.visible')
  })

  //Caso de testes
  it('Remover um item do carrinho', () => {
    // Clicar no ADD TO CART
    cy.xpath('//*[@id="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_badge').should('have.text', '1')

    // Clicar no botão REMOVE
    cy.xpath("//button[@id='remove-sauce-labs-backpack']").click()

    // Validar se o número do carrinho desapareceu e o botão voltou a "Add to cart"
    cy.get('.shopping_cart_badge').should('not.exist')
    cy.xpath('//*[@id="add-to-cart-sauce-labs-backpack"]').should('be.visible')
  })

})


//Cenário de testes
describe('Checkout', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })

  //Caso de testes
  it('Checkout com sucesso', () => {
    //Clicar no ADD TO CART
    cy.xpath('//*[@id="add-to-cart-sauce-labs-backpack"]').click()

    //Entrar no carrinho
    cy.xpath("//span[@class='shopping_cart_badge']").click()

    // Validar se está na página do carrinho
    cy.url().should('include', 'cart.html')

    //Clicar em checkout
    cy.xpath("//button[@id='checkout']").click()

    // Validar se está no passo 1 do checkout
    cy.url().should('include', 'checkout-step-one.html')

    //Preencher First Name
    cy.xpath("//input[@id='first-name']").type("sumara")

    //Preencher Last Name
    cy.xpath("//input[@id='last-name']").type("sales")

    //Preencher Zip Code 
    cy.xpath("//input[@id='postal-code']").type("4715-309")

    //Clicar em Continue
    cy.xpath("//input[@id='continue']").click()

    // Validar se avançou para o resumo do pedido
    cy.url().should('include', 'checkout-step-two.html')

    // clicar em Finish
    cy.xpath("//button[@id='finish']").click()

    // Validar a página e a mensagem de compra concluída
    cy.url().should('include', 'checkout-complete.html')
    cy.get('.complete-header').should('be.visible').and('have.text', 'Thank you for your order!')
  })

})