describe('Flujo completo paciente - E2E', () => {

    beforeEach(() => {
        cy.clearLocalStorage();
        cy.clearCookies();
    });

    it('login -> buscar turno -> preseleccionar -> carrito -> médico gestiona turno', () => {

        // ── 1. LOGIN PACIENTE ──────────────────────────────
        cy.visit('http://localhost:3000/login');

        cy.get('input[type="email"]').type('carlos@gmail.com');
        cy.get('input[type="password"]').type('123456');
        cy.get('button[type="submit"]').click();
        cy.wait(2000);
        cy.url().should('include', '/paciente');

        // ── 2. BUSCAR TURNO ──────────────────────────────
        cy.visit('http://localhost:3000/buscar-turnos');

        cy.get('select').first().select('ESPECIALIDAD');
        cy.get('button[type="submit"]').click();

        cy.contains('Seleccioná un tipo de servicio y una especialidad/práctica para buscar.')
            .should('be.visible');

        cy.get('button[aria-label="Cerrar mensaje"]').click();
        cy.get('.popup-overlay').should('not.exist');

        cy.get('select').eq(1)
            .should('not.be.disabled')
            .select('Cardiología');
        cy.get('button[type="submit"]').click();

        cy.contains('Resultados disponibles', { timeout: 10000 }).should('be.visible');

        // ── 3. PRESELECCIONAR TURNO ──────────────────────────────
        cy.get('button[aria-label="Preseleccionar turno"]')
            .first()
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.contains('Turno preseleccionado con éxito')
            .should('be.visible');

        cy.get('button[aria-label="Preseleccionar turno"]')
            .first()
            .should('be.disabled');

        // ── 4. IR AL CARRITO Y CONFIRMAR ──────────────────────────────
        cy.intercept('PATCH', '**/turnos/*/reservar').as('reservarTurno');

        cy.get('a[aria-label="Ver carrito"]').click();
        cy.url().should('contain', '/carrito');

        cy.contains('Carrito de turnos').should('be.visible');
        cy.contains('Cantidad de turnos:').should('be.visible');

        cy.get('button[aria-label="Confirmar preselección"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait('@reservarTurno')
            .its('response.statusCode')
            .should('be.oneOf', [200, 201]);

        cy.contains('Turnos confirmados con éxito')
            .should('be.visible');

        cy.contains('No hay turnos preseleccionados')
            .should('be.visible');

        // ── 5. LOGOUT PACIENTE ──────────────────────────────
        cy.get('button[id="navbar-logout"]').click();
        cy.url().should('eq', 'http://localhost:3000/');

        // ── 6. LOGIN MÉDICO ──────────────────────────────
        cy.visit('http://localhost:3000/login');

        cy.get('input[type="email"]').type('juan@gmail.com');
        cy.get('input[type="password"]').type('123456');
        cy.get('button[type="submit"]').click();
        cy.wait(2000);
        cy.url().should('include', '/medico');

        // ── 7. IR A MIS TURNOS Y GUARDAR DNI DEL PACIENTE ──────────────────────────────
        cy.contains('a', 'Mis turnos').click();

        cy.url().should('include', '/medico/turnos');

        cy.get('.turno-medico-card')
            .first()
            .should('be.visible')
            .invoke('text')
            .then((texto) => {
                const match = texto.match(/DNI:\s*(\d+)/);
                const dni = match ? match[1].trim() : '';

                expect(dni).to.not.equal('');

                cy.wrap(dni).as('dniPaciente');
            });

        // ── 8. VER HISTORIAL DEL PACIENTE ──────────────────────────────
        cy.contains('a', 'Historial').click();

        cy.url().should('include', '/medico/historial');

        cy.get('@dniPaciente').then((dni) => {
            cy.get('input[placeholder="Nombre, usuario, correo o DNI"]')
                .clear()
                .type(dni);
        });

        cy.contains('button', 'Buscar historial').click();

        cy.contains('button', 'Ver historial')
            .should('be.visible')
            .click();

        cy.contains('Historial de')
            .should('be.visible');

        // ── 9. VOLVER A MIS TURNOS ──────────────────────────────
        cy.contains('a', 'Mis turnos').click();

        cy.url().should('include', '/medico/turnos');

        cy.get('@dniPaciente').then((dni) => {
            cy.contains(`DNI: ${dni}`)
                .closest('.turno-medico-card')
                .as('turnoDelPaciente');
        });

        // ── 10. PROPONER CAMBIO DE FECHA ──────────────────────────────
        cy.intercept('PATCH', '**/turnos/*/propuesta-cambio').as('proponerCambio');

        cy.get('@turnoDelPaciente')
            .find('button[aria-label="Proponer cambio de fecha"]')
            .should('be.visible')
            .click();

        cy.contains('Proponer cambio de fecha')
            .should('be.visible');

        cy.get('@turnoDelPaciente').within(() => {
            cy.contains('Fecha:').invoke('text').then((fechaTexto) => {
                cy.contains('Horario:').invoke('text').then((horarioTexto) => {
                    const fecha = fechaTexto.replace('Fecha:', '').trim();

                    const horario = horarioTexto
                        .replace('Horario:', '')
                        .replace('hs', '')
                        .trim();

                    const [dia, mes, anio] = fecha.split('/');
                    const fechaDate = new Date(`2026-12-25T15:00:00.000Z`);

                    fechaDate.setDate(fechaDate.getDate() + 1);

                    const fechaFormateada = fechaDate.toISOString().slice(0, 16);

                    cy.get('input[type="datetime-local"]')
                        .clear()
                        .type(fechaFormateada);
                });
            });
        });

        cy.get('@turnoDelPaciente')
            .find('button[aria-label="Enviar propuesta"]')
            .click();

        cy.wait('@proponerCambio')
            .its('response.statusCode')
            .should('be.oneOf', [200, 201]);

        cy.contains('Propuesta de cambio enviada correctamente.')
            .should('be.visible');

        // ── 11. CANCELAR TURNO ──────────────────────────────
        cy.intercept('PATCH', '**/turnos/*/cancelar-medico').as('cancelarTurno');

        cy.get('@dniPaciente').then((dni) => {
            cy.contains(`DNI: ${dni}`)
                .closest('.turno-medico-card')
                .as('turnoParaCancelar');
        });

        cy.get('@turnoParaCancelar')
            .find('button[aria-label="Cancelar turno"]')
            .should('be.visible')
            .click();

        cy.contains('Cancelar turno')
            .should('be.visible');

        cy.get('@turnoParaCancelar')
            .find('input[placeholder="Ej: Surgió un imprevisto"]')
            .type('No puedo en ese día, problemas personales');

        cy.get('@turnoParaCancelar')
            .find('button[aria-label="Confirmar cancelación del turno"]')
            .click();

        cy.wait('@cancelarTurno')
            .its('response.statusCode')
            .should('be.oneOf', [200, 201]);

        cy.contains('Turno cancelado correctamente.')
            .should('be.visible');

        // ── 12. LOGOUT MÉDICO ──────────────────────────────
        cy.get('button[id="navbar-logout"]').click();
        cy.url().should('eq', 'http://localhost:3000/');
    });
});