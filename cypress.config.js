const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "https://www.app.athyna.com/",
    specPattern: "cypress/e2e/athyna-simple-validation/**/*.cy.js",
  },
});
