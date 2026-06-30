describe('Flujo completo paciente - E2E', () => {

    it('login -> buscar turno -> preseleccionar -> carrito', () => {

        // ── 1. LOGIN ────────────────────────────── PACIENTE
        cy.visit('http://localhost:3000/login');
        cy.get('input[type="email"]').type('carlos@gmail.com'); ///// ACA VA MAIL
        cy.get('input[type="password"]').type('123456'); ////// ACA VA PASSWORD
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/paciente');

        // ── 2. BUSCAR TURNO ──────────────────────────────
        cy.visit('http://localhost:3000/buscar');
        cy.get('select').first().select('ESPECIALIDAD');
        cy.get('button[type="submit"]').click();

        // Arroja el error al no ingresar Especialidad
        cy.contains('Seleccioná un tipo de servicio e ingresá un nombre para buscar.').should('be.visible');
        cy.get('button[aria-label="Cerrar mensaje"]').click();
        cy.get('.popup-overlay').should('not.exist');

        // Completamos con Cardiología para buscar turnos correctamente
        cy.get('input[id="nombre"]').type('Cardiología');
        cy.get('button[type="submit"]').click();
        cy.contains('Resultados disponibles').should('be.visible');

        // ── 3. Preseleccionamos turnos  ──────────────────────────────
        // Seleccionamos el turno 4 de esta página, y nos movemos a la siguiente y también seleccionamos
        cy.get('button[aria-label="Preseleccionar turno"]')
            .first()
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.contains('Turno preseleccionado con éxito').should('be.visible');

        cy.get('button[aria-label="Preseleccionar turno"]')
            .first()
            .should('be.disabled');

        // ── 4. CONFIRMAR PRESELECCIÓN ──────────────────────────────
        cy.get('a[aria-label="Ver carrito"]').click();
        cy.url().should('contain', '/carrito');
        cy.get('button[aria-label="Confirmar preselección"]').click();
        cy.contains('No hay turnos preseleccionados').should('be.visible');


        // ── 4. DESLOGUEARSE Y LOGUEARSE CON EL MEDICO ──────────────────────────────
        cy.get('button[id="navbar-logout"]').click();
        cy.url().should('eq', 'http://localhost:3000/');
        cy.visit('http://localhost:3000/login');
        cy.get('input[type="email"]').type('juan@gmail.com'); ///// EMAIL MEDICO
        cy.get('input[type="password"]').type('123456'); /////// PASSWORD MEDICO
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/medico');

        // ── 5. VERIFICAR HISTORIAL PACIENTE ──────────────────────────────
        cy.get('a[aria-label="Mis turnos"]').click();
        cy.get('.turno-medico-card').eq(0).invoke('text').then((texto) => {
            const match = texto.match(/DNI:\s*(\d+)/);
            const dni = match ? match[1].trim() : '';
            cy.wrap(dni).as('dniPaciente');
        });
        cy.get('a[href="/medico/historial"]').click();
        cy.url().should('include', '/medico/historial');
        cy.get('@dniPaciente').then((dni) => {
            cy.get('input[placeholder="Nombre, usuario, correo o DNI"]').type(dni);
        });
        cy.get('button[id="buscar-historial"]').click();
        cy.get('button[id="btn-ver-historial"]').should('be.visible').click();
        cy.contains('a', 'Mis turnos').click();
        cy.get('@dniPaciente').then((dni) => {
            cy.contains(`DNI: ${dni}`)
                .closest('.turno-medico-card')
                .find('button[aria-label="Proponer cambio de fecha"]')
                .click();
        });

        // ── 6. PROPONER CAMBIO DE FECHA ──────────────────────────────
        cy.contains('Fecha:').invoke('text').then((fechaTexto) => {
            cy.contains('Horario:').invoke('text').then((horarioTexto) => {
                const fecha = fechaTexto.replace('Fecha:', '').trim();
                const horario = horarioTexto.replace('Horario:', '').replace('hs', '').trim();
                const [dia, mes, anio] = fecha.split('/');
                const fechaDate = new Date(`${anio}-${mes}-${dia}T${horario}:00`);
                fechaDate.setDate(fechaDate.getDate() + 1);
                const fechaFormateada = fechaDate.toISOString().slice(0, 16);
                cy.get('input[id="nueva-fecha-y-hora"]')
                    .invoke('val', fechaFormateada)
                    .trigger('change');
            });
        });
        cy.get('button[aria-label="Enviar propuesta"]').click();
        // ── 6. CANCELAR TURNO ──────────────────────────────
        cy.intercept('PATCH', '**/turnos/*/cancelar-medico').as('cancelarTurno');

        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns('No puedo en ese día, problemas personales');
            cy.stub(win, 'confirm').returns(true);
            cy.stub(win, 'alert').as('alert');
        });
        cy.get('@dniPaciente').then((dni) => {
            cy.contains(`DNI: ${dni}`)
                .closest('.turno-medico-card')
                .find('button[aria-label="Cancelar turno"]')
                .click();
        });
        cy.wait('@cancelarTurno')
            .its('response.statusCode')
            .should('be.oneOf', [200, 201]);

        cy.get('@alert').should('have.been.calledWith', 'Turno cancelado correctamente.');

        cy.get('button[id="navbar-logout"]').click();
    });
});