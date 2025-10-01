describe("Herokuapp - Login", () => {
  it("logs in successfully with valid credentials", () => {
    cy.visit("/login");

    cy.get("#username").should("be.visible").type("tomsmith");
    cy.get("#password").should("be.visible").type("SuperSecretPassword!");
    cy.get("button[type='submit']").click();

    cy.url().should("include", "/secure");
    cy.get("#flash")
      .should("be.visible")
      .and("contain.text", "You logged into a secure area!");
  });

  it("shows error on invalid credentials", () => {
    cy.visit("/login");

    cy.get("#username").type("baduser");
    cy.get("#password").type("badpass");
    cy.get("button[type='submit']").click();

    cy.url().should("include", "/login");
    cy.get("#flash")
      .should("be.visible")
      .and("contain.text", "Your username is invalid!");
  });
});
