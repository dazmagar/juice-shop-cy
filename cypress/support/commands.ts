/// <reference types="cypress" />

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
