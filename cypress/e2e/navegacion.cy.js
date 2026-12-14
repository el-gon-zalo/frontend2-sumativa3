describe('Navegación', () => {
  beforeEach(() => {
    cy.visit('/contacto')
  })

  const irA = nombre => cy.contains('.navbar-nav a', nombre).click()

  it('navega a Entrenamientos', () => {
    irA('Entrenamientos')
    cy.location('pathname').should('eq', '/entrenamientos')
    cy.contains('Entrenamientos:').should('be.visible')
  })

  it('navega a Planificador', () => {
    irA('Planificador')
    cy.location('pathname').should('eq', '/planificador')
    cy.contains('h1', 'Planificador').should('be.visible')
  })

  it('navega a Inicio y vuelve a Contacto', () => {
    irA('Inicio')
    cy.location('pathname').should('eq', '/')

    irA('Contacto')
    cy.contains('h1', '¿Necesitas ayuda?').should('be.visible')
  })
})