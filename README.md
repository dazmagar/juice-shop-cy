# Juice Shop Cypress Tests

This is a Cypress-based test framework for the OWASP Juice Shop application, migrated from Playwright.

## Features

- **Page Object Model** with component-based architecture
- **Allure reporting** integration
- **TypeScript** support with path mapping
- **Environment-based configuration**
- **Cross-browser testing** support

## Project Structure

```
juice-shop-cy/
├── cypress/
│   ├── e2e/                 # Test files
│   ├── support/            # Support files and commands
│   └── fixtures/           # Test data
├── src/
│   ├── components/         # Reusable UI components
│   └── pages/             # Page objects
├── reports/               # Test reports and screenshots
├── cypress.config.ts      # Cypress configuration
└── package.json          # Dependencies and scripts
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .dev.env .env
```

3. Update environment variables in `.env` file with your test data.

## Running Tests

### Run all tests
```bash
npm run cypress:run
```

### Run tests in headed mode
```bash
npm run cypress:run:headed
```

### Run tests in specific browser
```bash
npm run cypress:run:chrome
npm run cypress:run:firefox
```

### Open Cypress Test Runner
```bash
npm run cypress:open
```

## Reporting

### Generate Allure Report
```bash
npm run allure:generate
```

### Open Allure Report
```bash
npm run allure:open
```

## Environment Variables

Configure your test environment in `.env` file:

```env
BASE_URL=http://localhost:3000
USER_EMAIL=test@example.com
USER_PASSWORD=password123
USER_QUESTION=What is your favorite color?
USER_ANSWER=blue
USER_COUNTRY=United States
USER_NAME=Test User
USER_MOBILE=1234567890
USER_ZIP=12345
USER_ADDRESS=123 Test Street
USER_CITY=Test City
USER_STATE=Test State
USER_CARD_NUMBER=4111111111111111
USER_CARD_EXPIRATION_DATE=12/25
```

## Component Architecture

The framework uses a component-based Page Object Model:

- **BaseComponent**: Base class with common methods
- **AppPage**: Main page object that aggregates all components
- **Individual Components**: Specific UI components (Login, Registration, Basket, etc.)

## Test Structure

Tests are organized by functionality:
- `login.cy.ts` - Authentication tests
- `registration.cy.ts` - User registration tests  
- `basket.cy.ts` - Shopping basket and checkout tests

## Linting and Formatting

```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix
```
