import { BaseComponent } from '@components/Base';

export class BasketComponent extends BaseComponent {
    private readonly selectors = {
        basketLink: 'button[routerlink="/basket"]',
        basketRoot: 'app-basket',
        totalPrice: '#price',
        checkoutButton: '#checkoutButton',
    };

    constructor() {
        super('app-root');
    }

    open(): void {
        cy.get(this.selectors.basketLink).click();
        cy.url().should('include', '/basket');
        cy.get(this.selectors.basketRoot).should('be.visible');
    }

    verifyTotalPrice(): void {
        let calculatedTotal = 0;

        cy.get('mat-row').each(($row) => {
            cy.wrap($row)
                .find('.cdk-column-quantity > span')
                .invoke('text')
                .then((quantityText) => {
                    const quantity = parseInt(quantityText.trim(), 10);
                    cy.wrap($row)
                        .find('.cdk-column-price')
                        .invoke('text')
                        .then((priceText) => {
                            const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
                            calculatedTotal += quantity * price;
                        });
                });
        });

        cy.get(this.selectors.totalPrice)
            .invoke('text')
            .then((totalText) => {
                const displayedTotal = parseFloat(totalText.replace(/[^0-9.]/g, ''));
                expect(calculatedTotal).to.equal(displayedTotal);
            });
    }

    proceedToCheckout(): void {
        this.click(this.selectors.checkoutButton);
        cy.url().should('include', '#/address/select');
        cy.get('app-address-select').should('be.visible');
    }
}
