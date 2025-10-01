describe("Herokuapp - File Upload", () => {
  it("uploads a file and verifies the filename", () => {
    cy.visit("/upload");

    cy.get("#file-upload").selectFile("cypress/fixtures/sample.txt");
    cy.get("#file-submit").click();

    cy.url().should("include", "/upload");
    cy.get("#uploaded-files").should("contain.text", "sample.txt");
  });
});
