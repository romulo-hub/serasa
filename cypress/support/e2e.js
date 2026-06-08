import "./commands";
import "@faker-js/faker";
import "cypress-plugin-api";

Cypress.on("uncaught:exception", (err, runnable) => {
  console.log("Erro capturado:", err.message);
  return false; // Impede o Cypress de falhar o teste
});
