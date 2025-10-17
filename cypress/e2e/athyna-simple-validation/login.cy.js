/// <reference types="cypress" />

describe("Login Page", () => {
  let data;

  beforeEach(() => {
    cy.fixture("loginData").then((loginData) => {
      data = loginData;
      cy.visit("/auth/login");
      cy.get('input[name="email"]').type(data.validUser.email);
      cy.get('input[name="password"]').type(data.validUser.password);
      cy.get('button[type="submit"]').click();
    });
  });

  it("should validate that the user sees the dashboard and the welcome message", () => {
    cy.url().should("include", "/dashboard");
    cy.contains("button", "Go to dashboard").scrollIntoView().click();
    cy.get('[data-testid="dashboard-greeting"]')
      .should("be.visible", { timeout: 10000 })
      .and("contain", data.validUser.name);
  });
});
