describe('Entrenamientos', () => {
  beforeEach(() => {
    cy.visit('/entrenamientos')
  })

  it('muestra los 11 entrenamientos', () => {
    cy.get('.card-primaria').should('have.length', 11)
  })

  it('abre el detalle y permite volver al listado', () => {
    cy.contains('.card-primaria', 'Press de banca')
      .contains('a', 'Ver detalle')
      .click()

    cy.location('pathname').should('eq', '/entrenamiento/2')
    cy.contains('h1', 'Press de banca').should('be.visible')
    cy.contains('Zona que entrena: Pecho').should('be.visible')

    cy.contains('a', 'Volver a entrenamientos').click()
    cy.location('pathname').should('eq', '/entrenamientos')
  })
})