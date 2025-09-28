/// <reference types="cypress" />

Cypress.Commands.add('dataCy', (value: string) => {
    return cy.get(`[data-cy=${value}]`);
});

Cypress.Commands.add('login', (email: string, password: string) => {
    cy.addConsentCookies();
    cy.get('#navbarAccount').click();
    cy.get('#navbarLoginButton').click();
    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('#loginButton').click();
});

Cypress.Commands.add('addConsentCookies', () => {
    const expires = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365 * 5;

    cy.setCookie('cookieconsent_status', 'dismiss', {
        domain: 'localhost',
        path: '/',
        // expires,
        httpOnly: false,
        secure: false,
        sameSite: 'lax',
    });

    cy.setCookie('welcomebanner_status', 'dismiss', {
        domain: 'localhost',
        path: '/',
        // expires,
        httpOnly: false,
        secure: false,
        sameSite: 'lax',
    });
});
