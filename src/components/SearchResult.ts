import { BaseComponent } from '@components/Base';
import { NavBarComponent } from '@components/NavBar';

export class SearchResultComponent extends BaseComponent {
    private readonly selectors = {
        itemName: '.item-name',
        addButton: '.basket-btn-container button',
    };

    private navBar: NavBarComponent;

    constructor() {
        super('app-search-result');
        this.navBar = new NavBarComponent();
    }

    addToBasket(productName: string): void {
        this.navBar.openSearch();
        this.navBar.submitSearch(productName);
        cy.get(this.rootSelector)
            .find(this.selectors.itemName)
            .contains(productName)
            .first()
            .closest('mat-grid-tile')
            .find(this.selectors.addButton)
            .click();
        this.navBar.clearSearch();
        this.navBar.closeSearch();
    }
}
