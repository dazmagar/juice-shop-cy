import { AppPage } from '@pages/AppPage';

describe('Registration Tests', () => {
    let app: AppPage;

    beforeEach(() => {
        app = new AppPage();
        app.open();
    });

    it('R-1: User can register with valid data', () => {
        cy.allure().tag('Registration');
        cy.allure().severity('critical');

        app.registration.register(
            Cypress.env('USER_EMAIL') ?? '',
            Cypress.env('USER_PASSWORD') ?? '',
            Cypress.env('USER_QUESTION') ?? '',
            Cypress.env('USER_ANSWER') ?? ''
        );
        app.registration.verifySuccessNotification('Registration completed successfully. You can now log in.');
    });
});
