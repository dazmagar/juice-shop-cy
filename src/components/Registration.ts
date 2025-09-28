import { BaseComponent } from '@components/Base';
import { NavBarComponent } from '@components/NavBar';

export class RegistrationComponent extends BaseComponent {
    private readonly selectors = {
        registerLink: '#newCustomerLink a',
        emailInput: '#emailControl',
        passwordInput: '#passwordControl',
        repeatPasswordInput: '#repeatPasswordControl',
        securityQuestionSelect: 'mat-select[name="securityQuestion"]',
        securityOption: (text: string) => `mat-option:contains("${text}")`,
        securityAnswerInput: '#securityAnswerControl',
        registerButton: '#registerButton',
        successMessage: 'simple-snack-bar .mdc-snackbar__label',
    };

    private navBar: NavBarComponent;

    constructor() {
        super('#registration-form');
        this.navBar = new NavBarComponent();
    }

    openRegistrationForm(): void {
        cy.get(this.selectors.registerLink).should('be.visible', { timeout: 5000 }).click();
        this.waitForVisible(this.selectors.emailInput);
    }

    enterEmail(email: string): void {
        this.fill(this.selectors.emailInput, email);
    }

    enterPassword(password: string): void {
        this.fill(this.selectors.passwordInput, password);
    }

    enterRepeatPassword(password: string): void {
        this.fill(this.selectors.repeatPasswordInput, password);
    }

    selectSecurityQuestion(question: string): void {
        cy.get(this.selectors.securityQuestionSelect).click();
        cy.get(this.selectors.securityOption(question)).click();
    }

    enterSecurityAnswer(answer: string): void {
        this.fill(this.selectors.securityAnswerInput, answer);
    }

    clickRegister(): void {
        this.click(this.selectors.registerButton);
    }

    verifySuccessNotification(expectedText: string): void {
        cy.get(this.selectors.successMessage)
            .contains(expectedText)
            .should('be.visible', { timeout: 5000 })
            .should('contain.text', expectedText);
    }

    register(email: string, password: string, question: string, answer: string): void {
        this.navBar.openAccountMenu();
        this.navBar.clickLoginLink();
        this.openRegistrationForm();
        this.enterEmail(email);
        this.enterPassword(password);
        this.enterRepeatPassword(password);
        this.selectSecurityQuestion(question);
        this.enterSecurityAnswer(answer);
        this.clickRegister();
    }
}
