import { BaseComponent } from '@components/Base';

export class AddressCreateComponent extends BaseComponent {
    private readonly selectors = {
        addressCreateForm: 'app-address-create',
        submitButton: '#submitButton',
        countryInput: 'input[placeholder="Please provide a country."]',
        nameInput: 'input[placeholder="Please provide a name."]',
        mobileInput: 'input[placeholder="Please provide a mobile number."]',
        zipInput: 'input[placeholder="Please provide a ZIP code."]',
        addressInput: 'textarea[placeholder="Please provide an address."]',
        cityInput: 'input[placeholder="Please provide a city."]',
        stateInput: 'input[placeholder="Please provide a state."]',
    };

    constructor() {
        super('app-address-create');
    }

    fillAddressForm(): void {
        this.waitForVisible(this.selectors.countryInput);
        this.fill(this.selectors.countryInput, Cypress.env('USER_COUNTRY') || '');
        this.fill(this.selectors.nameInput, Cypress.env('USER_NAME') || '');
        this.fill(this.selectors.mobileInput, Cypress.env('USER_MOBILE') || '');
        this.fill(this.selectors.zipInput, Cypress.env('USER_ZIP') || '');
        this.fill(this.selectors.addressInput, Cypress.env('USER_ADDRESS') || '');
        this.fill(this.selectors.cityInput, Cypress.env('USER_CITY') || '');
        this.fill(this.selectors.stateInput, Cypress.env('USER_STATE') || '');
        this.click(this.selectors.submitButton);
    }
}
