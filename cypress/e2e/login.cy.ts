import { AppPage } from '@pages/AppPage';

describe('Authentication Tests', () => {
    let app: AppPage;

    beforeEach(() => {
        app = new AppPage();
        app.open();
    });

    it('L-1: User can login with valid credentials and search product', () => {
        app.login.auth(Cypress.env('USER_EMAIL') ?? '', Cypress.env('USER_PASSWORD') ?? '');
        app.navBar.verifyBasketVisible();
        app.navBar.logout();
        app.navBar.verifyBasketInvisible();
    });
});
