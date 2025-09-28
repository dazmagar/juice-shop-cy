import { BaseComponent } from '@components/Base';
import { NavBarComponent } from '@components/NavBar';

export class LoginComponent extends BaseComponent {
    private readonly selectors = {
        usernameInput: '#email',
        passwordInput: '#password',
        loginButton: '#loginButton',
    };

    private navBar: NavBarComponent;

    constructor() {
        super('#login-form');
        this.navBar = new NavBarComponent();
    }

    enterUsername(username: string): void {
        this.fill(this.selectors.usernameInput, username);
    }

    enterPassword(password: string): void {
        this.fill(this.selectors.passwordInput, password);
    }

    clickLogin(): void {
        this.click(this.selectors.loginButton);
    }

    auth(username: string, password: string): void {
        this.navBar.openAccountMenu();
        this.navBar.clickLoginLink();
        this.waitForVisible(this.selectors.usernameInput);
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }
}
