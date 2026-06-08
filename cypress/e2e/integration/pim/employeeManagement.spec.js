/// <reference types="cypress" />

import orangeHRM from "../front-end/index";
import { faker } from "@faker-js/faker";

describe("OrangeHRM - Gestão de Funcionários", () => {
  const funcionario = {
    nome: faker.person.firstName(),
    nomeMeio: faker.person.middleName(),
    snome: faker.person.lastName(),
  };

  const contactData = {
    telefone: faker.phone.number({ style: "national" }).slice(0, 15),
    email: `${faker.person.firstName().toLowerCase()}@example.com`,
  };

  it("Deve executar a jornada completa de ponta a ponta com dados válidos", () => {
    orangeHRM.acessarTelaLogin();
    orangeHRM.realizarLogin("Admin", "admin123");
    orangeHRM.validarLoginSucesso();

    orangeHRM.acessarModuloPim();
    orangeHRM.clicarAdicionarFuncionario();
    orangeHRM.preencherDadosDoFuncionario(
      funcionario.nome,
      funcionario.nomeMeio,
      funcionario.snome,
    );
    orangeHRM.salvarFuncionario();

    orangeHRM.acessarModuloPim();
    orangeHRM.pesquisarFuncionarioPorIdSalvo();
    orangeHRM.validarFuncionarioNaTabela(funcionario.nome, funcionario.snome);

    orangeHRM.clicarEditarFuncionario();
    orangeHRM.acessarAbaDetalhesDeContato();
    orangeHRM.preencherInformacoesDeContatoReduzido(
      contactData.telefone,
      contactData.email,
    );
    orangeHRM.salvarDetalhesDeContato();

    orangeHRM.acessarModuloPim();
    orangeHRM.pesquisarFuncionarioPorIdSalvo();
    orangeHRM.validarFuncionarioNaTabela(funcionario.nome, funcionario.snome);

    orangeHRM.clicarEditarFuncionario();
    orangeHRM.acessarAbaDetalhesDeContato();
    orangeHRM.validarDadosDeContatoReduzidoSalvos(
      contactData.telefone,
      contactData.email,
    );
  });
});
