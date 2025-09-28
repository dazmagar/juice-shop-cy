import { defineConfig } from 'cypress';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.dev.env' });
const viewportWidth = parseInt(process.env.VIEWPORT_WIDTH ?? '1920', 10);
const viewportHeight = parseInt(process.env.VIEWPORT_HEIGHT ?? '1080', 10);

export default defineConfig({
    e2e: {
        baseUrl: process.env.BASE_URL,
        viewportWidth,
        viewportHeight,
        video: false,
        screenshotOnRunFailure: true,
        defaultCommandTimeout: 10000,
        requestTimeout: 10000,
        responseTimeout: 10000,
        pageLoadTimeout: 30000,
        supportFile: 'cypress/support/e2e.ts',
        specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        fixturesFolder: 'cypress/fixtures',
        screenshotsFolder: 'reports/screenshots',
        videosFolder: 'reports/videos',
        downloadsFolder: 'reports/downloads',
        trashAssetsBeforeRuns: true,
        setupNodeEvents(on, config) {
            // Allure reporter integration
            const allureWriter = require('@shelex/cypress-allure-plugin/writer');
            allureWriter(on, config);
            return config;
        },
    },
    env: {
        allure: true,
        allureResultsPath: 'reports/allure-results',
        USER_EMAIL: process.env.USER_EMAIL ?? '',
        USER_PASSWORD: process.env.USER_PASSWORD ?? '',
        USER_QUESTION: process.env.USER_QUESTION ?? '',
        USER_ANSWER: process.env.USER_ANSWER ?? '',
        USER_COUNTRY: process.env.USER_COUNTRY ?? '',
        USER_NAME: process.env.USER_NAME ?? '',
        USER_MOBILE: process.env.USER_MOBILE ?? '',
        USER_ZIP: process.env.USER_ZIP ?? '',
        USER_ADDRESS: process.env.USER_ADDRESS ?? '',
        USER_CITY: process.env.USER_CITY ?? '',
        USER_STATE: process.env.USER_STATE ?? '',
        USER_CARD_NUMBER: process.env.USER_CARD_NUMBER ?? '',
        USER_CARD_EXPIRATION_DATE: process.env.USER_CARD_EXPIRATION_DATE ?? '',
    },
});
