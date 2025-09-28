import { AppPage } from '@pages/AppPage';

describe('Basket Tests', () => {
    let app: AppPage;

    beforeEach(() => {
        app = new AppPage();
        app.open();
    });

    it('B-1: User can add product to basket', () => {
        cy.allure().tag('Basket');
        cy.allure().severity('critical');

        app.login.auth(Cypress.env('USER_EMAIL') ?? '', Cypress.env('USER_PASSWORD') ?? '');
        app.navBar.verifyBasketVisible();

        app.searchResult.addToBasket('Apple Juice');
        app.navBar.verifyBasketCount(1);

        app.searchResult.addToBasket('Orange Juice');
        app.navBar.verifyBasketCount(2);

        app.basket.open();
        app.basket.verifyTotalPrice();
        app.basket.proceedToCheckout();

        app.addressSelect.waitForAddressSelectVisible();
        app.addressSelect.verifyAndAddAddress();
        app.addressSelect.continueToDelivery();

        app.deliveryAddress.waitForDeliveryAddressVisible();
        app.deliveryAddress.selectDeliveryOption('Standard Delivery');
        app.deliveryAddress.continueToPayment();

        app.payment.waitForPaymentVisible();
        app.payment.pay();
        app.payment.continueToReview();

        app.orderSummary.waitForOrderSummaryVisible();
        app.orderSummary.placeOrderAndPay();

        app.orderCompletion.waitForOrderCompletionVisible();
        app.orderCompletion.verifyThankYou();

        app.navBar.goHome();
    });
});
