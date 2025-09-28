import { BaseComponent } from '@components/Base';

export class OrderSummaryComponent extends BaseComponent {
    private readonly selectors = {
        placeOrderButton: 'button:contains("Place your order and pay")',
    };

    constructor() {
        super('app-order-summary');
    }

    placeOrderAndPay(): void {
        cy.get(this.selectors.placeOrderButton).first().click();
    }

    waitForOrderSummaryVisible(): void {
        cy.get('.order-summary').should('be.visible', { timeout: 5000 });
    }
}
