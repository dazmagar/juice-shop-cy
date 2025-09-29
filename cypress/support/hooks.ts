// before(() => {
//     cy.log('Starting test suite');
// });

beforeEach(() => {
    cy.addConsentCookies();
});

// after(() => {
//     cy.log('Test suite completed');
// });

// afterEach(() => {
//     cy.get('body').should('be.visible');
//     cy.screenshot('test-failure');
// });
