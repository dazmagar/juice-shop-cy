import './commands';
import './hooks.ts';
import '@shelex/cypress-allure-plugin';

declare global {
    namespace Cypress {
        interface Chainable {
            // Custom command to add cookies for consent banners
            addConsentCookies(): Chainable<void>;
        }
    }
}
