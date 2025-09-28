import { BaseComponent } from '@components/Base';

export class PaymentMethodComponent extends BaseComponent {
    private readonly selectors = {
        nameInput: 'input[type="text"][matinput]',
        cardNumberInput: 'input[type="number"][matinput]',
        expiryMonthSelect: 'select[matnativecontrol]',
        expiryYearSelect: 'select[matnativecontrol]',
        submitButton: '#submitButton',
    };

    constructor() {
        super('app-payment-method');
    }

    addCard(): void {
        const name = Cypress.env('USER_NAME') || '';
        const cardNumber = Cypress.env('USER_CARD_NUMBER') || '';
        const expiration = Cypress.env('USER_CARD_EXPIRATION_DATE') || '';
        const [month, year] = expiration.split('/');
        this.fill(this.selectors.nameInput, name);
        this.fill(this.selectors.cardNumberInput, cardNumber);
        cy.get(this.selectors.expiryMonthSelect).first().select(month);
        cy.get(this.selectors.expiryYearSelect).last().select(year);
        this.click(this.selectors.submitButton);
    }
}
