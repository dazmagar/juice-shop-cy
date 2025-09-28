import { BaseComponent } from '@components/Base';

export class NavBarComponent extends BaseComponent {
    private readonly selectors = {
        accountButton: '#navbarAccount',
        loginMenuItem: '#navbarLoginButton',
        searchIcon: '.mat-search_icon-search',
        searchCloseIcon: '.mat-search_icon-close',
        searchInput: 'app-mat-search-bar input',
        homeButton: '#homeButton',
        basketCount: 'button[routerlink="/basket"] .fa-layers-counter',
        basketLink: 'button[routerlink="/basket"]',
        logoutButton: '#navbarLogoutButton',
    };

    constructor() {
        super('app-navbar');
    }

    goHome(): void {
        cy.get(this.selectors.homeButton).click();
        cy.get('app-search-result').should('be.visible', { timeout: 5000 });
    }

    openSearch(): void {
        cy.get(this.rootSelector).find(this.selectors.searchIcon).click();
        cy.get(this.rootSelector).find(this.selectors.searchInput).should('be.visible', { timeout: 5000 });
    }

    enterSearchTerm(term: string): void {
        this.fill(this.selectors.searchInput, term);
    }

    submitSearch(term: string): void {
        this.enterSearchTerm(term);
        cy.get(this.rootSelector).find(this.selectors.searchInput).type('{enter}');
    }

    clearSearch(): void {
        cy.get(this.rootSelector).find(this.selectors.searchInput).clear();
        cy.get(this.rootSelector).find(this.selectors.searchInput).type('{enter}');
    }

    closeSearch(): void {
        cy.get(this.rootSelector).find(this.selectors.searchCloseIcon).click();
        cy.get(this.rootSelector).find(this.selectors.searchInput).should('not.be.visible', { timeout: 5000 });
        cy.get(this.rootSelector).find('.mat-search_icons').should('not.have.class', '--active');
    }

    openAccountMenu(): void {
        this.click(this.selectors.accountButton);
    }

    clickLoginLink(): void {
        cy.get(this.selectors.loginMenuItem).click();
    }

    logout(): void {
        this.openAccountMenu();
        cy.get(this.selectors.logoutButton).click();
    }

    verifyBasketVisible(): void {
        cy.get(this.selectors.basketLink).should('be.visible', { timeout: 5000 });
    }

    verifyBasketInvisible(): void {
        cy.get(this.selectors.basketLink).should('not.exist');
    }

    getBasketCount(): Cypress.Chainable<number> {
        return cy
            .get(this.selectors.basketCount)
            .invoke('text')
            .then((text) => {
                return parseInt(text.trim(), 10);
            });
    }

    verifyBasketCount(expectedCount: number): void {
        this.getBasketCount().should('eq', expectedCount);
    }

    openBasket(): void {
        cy.get(this.selectors.basketLink).click();
    }
}
