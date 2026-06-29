describe('Login Paciente - E2E', () => {
    beforeEach(() => {
        cy.visit('http://localhost:3000/login');
    });

    it('deberia loguearme correctamente y redirigirme al dashboard', () => {
        // Completa el formulario
        cy.get('input[type="email"]').type('jedrez@gmail.com');
        cy.get('input[type="password"]').type('1234');

        // Haces click en el botón
        cy.get('button[type="submit"]').click();

        // Verificas que redirigió correctamente
        cy.url().should('include', '/medico');

    });
});