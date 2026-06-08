const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: false,
  screenshotOnRunFailure: true,

  e2e: {
    baseUrl: "https://opensource-demo.orangehrmlive.com",
    specPattern: [
      "cypress/e2e/integration/pim/**/*.spec.js",
      "cypress/e2e/api/**/*.cy.js",
    ],
    env: {
      apiUrl: "https://fakestoreapi.com",
    },
  },
});
