import { BaseComponent } from '@components/Base';
import { PaymentMethodComponent } from '@components/PaymentMethod';

export class PaymentComponent extends BaseComponent {
    private readonly selectors = {
        walletBalance: '.card-title:contains("Wallet Balance")',
        payButton: 'button:contains("Pay")',
        addCardButton: 'mat-panel-title:contains("Add new card")',
        cardRadio: 'mat-radio-button input[type="radio"]',
        proceedToReviewButton: '[aria-label="Proceed to review"]',
    };

    private paymentMethod: PaymentMethodComponent;

    constructor() {
        super('app-payment-method');
        this.paymentMethod = new PaymentMethodComponent();
    }

    pay(): void {
        cy.get('body').then(($body) => {
            if ($body.find(this.selectors.cardRadio).length > 0) {
                cy.get(this.selectors.cardRadio).first().click();
            } else {
                cy.get(this.selectors.addCardButton).click();
                this.paymentMethod.addCard();
                cy.get(this.selectors.cardRadio).first().click();
            }
        });
    }

    continueToReview(): void {
        cy.get(this.selectors.proceedToReviewButton).should('not.be.disabled').click();
    }

    waitForPaymentVisible(): void {
        cy.get('h1').contains('My Payment Options').should('be.visible', { timeout: 5000 });
    }
}
