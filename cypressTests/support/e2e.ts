// ***********************************************************
// This support file is loaded before test files.
// Good place to register custom commands and global hooks.
// ***********************************************************
import "./commands";

beforeEach(() => {
  // If you want clean logs or cookies between tests, adjust here.
  // cy.clearCookies();
});
