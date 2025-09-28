export class BaseComponent {
    protected readonly rootSelector: string;

    constructor(rootSelector: string) {
        this.rootSelector = rootSelector;
    }

    protected getElement(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.rootSelector).find(selector);
    }

    protected getText(selector: string): Cypress.Chainable<string> {
        return this.getElement(selector).invoke('text');
    }

    protected click(selector: string): void {
        this.getElement(selector).click();
    }

    protected fill(selector: string, text: string): void {
        this.getElement(selector).clear().type(text);
    }

    protected isVisible(selector: string): Cypress.Chainable<boolean> {
        return this.getElement(selector).should('be.visible').then(() => true);
    }

    protected waitForVisible(selector: string, timeout = 10000): void {
        this.getElement(selector).should('be.visible', { timeout });
    }

    protected waitForHidden(selector: string, timeout = 10000): void {
        this.getElement(selector).should('not.be.visible', { timeout });
    }

    protected shouldContainText(selector: string, text: string): void {
        this.getElement(selector).should('contain.text', text);
    }

    protected shouldHaveValue(selector: string, value: string): void {
        this.getElement(selector).should('have.value', value);
    }

    protected shouldHaveClass(selector: string, className: string): void {
        this.getElement(selector).should('have.class', className);
    }

    protected shouldNotHaveClass(selector: string, className: string): void {
        this.getElement(selector).should('not.have.class', className);
    }
}
