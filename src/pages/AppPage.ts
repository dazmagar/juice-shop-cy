import { RegistrationComponent } from '@components/Registration';
import { LoginComponent } from '@components/Login';
import { NavBarComponent } from '@components/NavBar';
import { SearchResultComponent } from '@components/SearchResult';
import { BasketComponent } from '@components/Basket';
import { AddressSelectComponent } from '@components/AddressSelect';
import { AddressCreateComponent } from '@components/AddressCreate';
import { DeliveryAddressComponent } from '@components/DeliveryAddress';
import { PaymentComponent } from '@components/Payment';
import { PaymentMethodComponent } from '@components/PaymentMethod';
import { OrderSummaryComponent } from '@components/OrderSummary';
import { OrderCompletionComponent } from '@components/OrderCompletion';

export class AppPage {
    public readonly registration: RegistrationComponent;
    public readonly login: LoginComponent;
    public readonly navBar: NavBarComponent;
    public readonly searchResult: SearchResultComponent;
    public readonly basket: BasketComponent;
    public readonly addressSelect: AddressSelectComponent;
    public readonly addressCreate: AddressCreateComponent;
    public readonly deliveryAddress: DeliveryAddressComponent;
    public readonly paymentMethod: PaymentMethodComponent;
    public readonly payment: PaymentComponent;
    public readonly orderSummary: OrderSummaryComponent;
    public readonly orderCompletion: OrderCompletionComponent;

    constructor() {
        this.navBar = new NavBarComponent();
        this.searchResult = new SearchResultComponent();
        this.login = new LoginComponent();
        this.registration = new RegistrationComponent();
        this.basket = new BasketComponent();
        this.addressCreate = new AddressCreateComponent();
        this.addressSelect = new AddressSelectComponent();
        this.deliveryAddress = new DeliveryAddressComponent();
        this.paymentMethod = new PaymentMethodComponent();
        this.payment = new PaymentComponent();
        this.orderSummary = new OrderSummaryComponent();
        this.orderCompletion = new OrderCompletionComponent();
    }

    open(): void {
        cy.visit('/');
    }
}
