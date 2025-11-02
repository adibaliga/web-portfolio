describe('Homepage', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the hero section', () => {
    cy.contains('Hi, my name is').should('be.visible')
    cy.contains('Adithya Baliga B.').should('be.visible')
    cy.contains('I build things for the web & mobile').should('be.visible')
  })

  it('should have working navigation links', () => {
    cy.contains('About').click()
    cy.url().should('include', '#about')
    
    cy.contains('Skills').click()
    cy.url().should('include', '#skills')
    
    cy.contains('Projects').click()
    cy.url().should('include', '#projects')
    
    cy.contains('Contact').click()
    cy.url().should('include', '#contact')
  })

  it('should toggle theme', () => {
    cy.get('button[aria-label="Toggle theme"]').click()
    cy.get('html').should('have.class', 'dark')
    
    cy.get('button[aria-label="Toggle theme"]').click()
    cy.get('html').should('not.have.class', 'dark')
  })

  it('should display projects section', () => {
    cy.contains('Featured Projects').should('be.visible')
    cy.contains('Enterprise CRM Application').should('be.visible')
    cy.contains('IoT Light Control System').should('be.visible')
    cy.contains('Healthcare Management Platform').should('be.visible')
  })

  it('should scroll to about section when clicking scroll down', () => {
    cy.contains('Scroll Down').click()
    cy.url().should('include', '#about')
  })

  it('should have contact form', () => {
    cy.contains('Get In Touch').should('be.visible')
    cy.get('input[name="name"]').should('be.visible')
    cy.get('input[name="email"]').should('be.visible')
    cy.get('input[name="subject"]').should('be.visible')
    cy.get('textarea[name="message"]').should('be.visible')
  })
})

