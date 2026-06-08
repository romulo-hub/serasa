import { ELEMENTS } from "./elements";

class OrangeHRM {
  idDoFuncionario = "";

  acessarTelaLogin() {
    cy.visit(ELEMENTS.visit);
  }

  realizarLogin(usuario, senha) {
    cy.get(ELEMENTS.login.username).should("be.visible").type(usuario);
    cy.get(ELEMENTS.login.password).should("be.visible").type(senha);
    cy.get(ELEMENTS.login.buttonSubmit).click();
  }

  validarLoginSucesso() {
    cy.url().should("contain", "dashboard");
  }

  acessarModuloPim() {
    cy.visit("/web/index.php/pim/viewEmployeeList");
  }

  clicarAdicionarFuncionario() {
    cy.get(ELEMENTS.pim.buttonAdd).should("be.visible").click();
  }

  preencherDadosDoFuncionario(nome, nomeMeio, sobrenome) {
    cy.get(ELEMENTS.pim.firstName).should("be.visible").type(nome);
    cy.get(ELEMENTS.pim.middleName).type(nomeMeio);
    cy.get(ELEMENTS.pim.lastName).type(sobrenome);

    const idDinamico = `PIM${String(Date.now()).slice(-7)}`;
    cy.get(ELEMENTS.pim.employeeId).clear().type(idDinamico);

    this.idDoFuncionario = idDinamico;
  }

  salvarFuncionario() {
    cy.intercept("POST", "**/api/v2/pim/employees").as("criarFuncionarioApi");
    cy.get(ELEMENTS.pim.buttonSave).click();
    cy.wait("@criarFuncionarioApi")
      .its("response.statusCode")
      .should("eq", 200);
  }

  pesquisarFuncionarioPorIdSalvo() {
    cy.get(ELEMENTS.pim.searchEmployeeId)
      .should("be.visible")
      .type(this.idDoFuncionario);
    cy.get(ELEMENTS.pim.buttonSearch).click({ force: true });
  }

  validarFuncionarioNaTabela(nome, sobrenome) {
    cy.get(ELEMENTS.pim.tableFirstRow)
      .should("be.visible")
      .and("contain", nome)
      .and("contain", sobrenome);
  }

  clicarEditarFuncionario() {
    cy.wait(800);

    cy.get(ELEMENTS.pim.buttonEditRow).first().click({ force: true });
  }

  acessarAbaDetalhesDeContato() {
    cy.get(ELEMENTS.contactDetails.tabContactDetails)
      .should("be.visible")
      .click();
  }

  preencherInformacoesDeContatoReduzido(telefone, email) {
    cy.get(ELEMENTS.contactDetails.telephoneHome).clear().type(telefone);
    cy.get(ELEMENTS.contactDetails.emailWork).clear().type(email);
  }

  salvarDetalhesDeContato() {
    cy.get(ELEMENTS.contactDetails.buttonSave).click();

    cy.get(".oxd-toast", { timeout: 8000 })
      .should("be.visible")
      .and("contain", "Successfully Updated");
  }

  validarDadosDeContatoReduzidoSalvos(telefone, email) {
    cy.get(ELEMENTS.contactDetails.telephoneHome, { timeout: 6000 }).should(
      "have.value",
      telefone,
    );
    cy.get(ELEMENTS.contactDetails.emailWork).should("have.value", email);
  }
}

export default new OrangeHRM();
