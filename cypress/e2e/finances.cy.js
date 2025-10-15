describe('Transações', () => {
    // hooks -> executar antes ou depois / de cada ou de todos testes
    // before
    // after
    // beforeEach
    // afterEach

    beforeEach(() => {
        cy.visit('https://devfinance-agilizei.netlify.app')
    })

    it('Cadastrar uma entreda', () => {
        criarTransacao('Salário', 8500)
        cy.get("tbody tr td.description").should('have.text', 'Salário')

    });

    it('Cadastrar uma saída', () => {
        criarTransacao('Agua', -150)
        cy.get("tbody tr td.description").should('have.text', 'Agua')

    });

    it('Excluir Transação', () => {
        criarTransacao('Salário', 8000)
        // teste
        // cy.contains(".description", 'Salário')
        //     .parent()
        //     .find('img')
        //     .click()

        cy.contains(".description", 'Salário')
            .siblings()
            .children('img')
            .click()

        cy.get('tbody tr').should("have.length", 0)
    });
})

function criarTransacao(descricao, valor) {
    cy.contains('+ Nova Transação').click()
    cy.get('#description').type(descricao)
    cy.get('#amount').type(valor)
    cy.get('#date').type('2025-09-09')
    cy.get('#date').type('2025-09-09')
    cy.contains('Salvar').click()
}