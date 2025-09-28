import { BaseComponent } from '@components/Base';
import { AddressCreateComponent } from '@components/AddressCreate';

export class AddressSelectComponent extends BaseComponent {
    private readonly selectors = {
        addressSelect: 'app-address-select',
        addNewAddressButton: '.btn-new-address',
        addressRow: 'mat-row',
        selectAddressRadio: 'mat-radio-button input[type="radio"]',
        continueButton: '.btn-next',
    };

    private readonly addressCreate: AddressCreateComponent;

    constructor() {
        super('app-address-select');
        this.addressCreate = new AddressCreateComponent();
    }

    waitForAddressSelectVisible(): void {
        cy.get(this.selectors.addressSelect).should('be.visible', { timeout: 5000 });
    }

    verifyAndAddAddress(): void {
        cy.get('body').then(($body) => {
            if ($body.find(this.selectors.addressRow).length > 0) {
                cy.get(this.selectors.selectAddressRadio).first().click();
            } else {
                this.click(this.selectors.addNewAddressButton);
                this.addressCreate.fillAddressForm();
                cy.get(this.selectors.selectAddressRadio).last().click();
            }
        });
    }

    continueToDelivery(): void {
        cy.get(this.selectors.continueButton).click();
    }
}
