import { BaseComponent } from '@components/Base';

export class OrderCompletionComponent extends BaseComponent {
    private readonly selectors = {
        thankYouHeading: 'h1:contains("Thank you for your purchase!")',
    };

    constructor() {
        super('app-order-completion');
    }

    verifyThankYou(): void {
        cy.get(this.selectors.thankYouHeading).should('be.visible');
    }

    waitForOrderCompletionVisible(): void {
        cy.get(this.selectors.thankYouHeading).should('be.visible', { timeout: 5000 });
    }
}
