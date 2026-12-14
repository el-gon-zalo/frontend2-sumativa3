describe('Planificador', () => {
  it('agrega y quita un entrenamiento', () => {
    cy.visit('/entrenamientos')
    cy.contains('a', 'Ver detalle').click()
    cy.contains('button', 'Agregar al planificador').click()
    cy.contains('button', 'Quitar del planificador').click()
    cy.contains('button', 'Agregar al planificador').should('be.visible')
  })
})