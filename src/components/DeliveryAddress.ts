import { BaseComponent } from '@components/Base';

export type DeliveryOption = 'One Day Delivery' | 'Fast Delivery' | 'Standard Delivery';

export class DeliveryAddressComponent extends BaseComponent {
    private readonly selectors = {
        deliveryMethodPage: 'app-delivery-method',
        deliveryOptionRadio: 'mat-radio-button input[type="radio"]',
        oneDayDeliveryRow: 'mat-row:contains("One Day Delivery")',
        fastDeliveryRow: 'mat-row:contains("Fast Delivery")',
        standardDeliveryRow: 'mat-row:contains("Standard Delivery")',
        continueButton: 'button.nextButton',
    };

    constructor() {
        super('app-delivery-method');
    }

    waitForDeliveryAddressVisible(): void {
        cy.get(this.selectors.deliveryMethodPage).should('be.visible', { timeout: 5000 });
    }

    selectDeliveryOption(option: DeliveryOption): void {
        let rowSelector: string;
        switch (option) {
            case 'One Day Delivery':
                rowSelector = this.selectors.oneDayDeliveryRow;
                break;
            case 'Fast Delivery':
                rowSelector = this.selectors.fastDeliveryRow;
                break;
            case 'Standard Delivery':
                rowSelector = this.selectors.standardDeliveryRow;
                break;
            default:
                throw new Error(`Unsupported delivery option: ${option}`);
        }
        cy.get(`${rowSelector} ${this.selectors.deliveryOptionRadio}`).click();
    }

    continueToPayment(): void {
        cy.get(this.selectors.continueButton).click();
    }
}
