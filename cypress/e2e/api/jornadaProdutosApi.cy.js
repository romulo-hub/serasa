/// <reference types="cypress" />

import { faker } from "@faker-js/faker";

describe("Jornada End-to-End de API - Ciclo de Vida e Contratos (FakeStore)", () => {
  const baseUrl = "https://fakestoreapi.com";
  const idProdutoExistente = 1;

  context("GET /products - Listagem e Contrato", () => {
    it("Buscar a lista de todos os produtos disponíveis e retornar 200 com a estrutura de dados correta", () => {
      const correlationId = faker.string.uuid();

      cy.api({
        method: "GET",
        failOnStatusCode: false,
        url: `${baseUrl}/products`,
        headers: {
          "Content-Type": "application/json",
          "X-Correlation-ID": correlationId,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("array");
        expect(response.body.length).to.be.greaterThan(0);

        const produtosAleatorios = faker.helpers.arrayElements(
          response.body,
          3,
        );

        produtosAleatorios.forEach((produto) => {
          expect(produto).to.have.property("id").that.is.a("number");
          expect(produto).to.have.property("title").that.is.a("string");
          expect(produto).to.have.property("price").that.is.a("number");
          expect(produto).to.have.property("description").that.is.a("string");
          expect(produto).to.have.property("category").that.is.a("string");
          expect(produto).to.have.property("image").that.is.a("string");
          expect(produto.image).to.match(/^https?:\/\//);
        });
      });
    });

    it("Deve retornar status 200 e os detalhes corretos de um produto ao passar um ID válido", () => {
      const idProdutoValido = faker.number.int({ min: 1, max: 20 });

      cy.api({
        method: "GET",
        failOnStatusCode: false,
        url: `${baseUrl}/products/${idProdutoValido}`,
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("object");
        expect(response.body).to.have.property("id").that.is.a("number");
        expect(response.body.id).to.eq(idProdutoValido);
        expect(response.body).to.have.property("title").that.is.a("string");
        expect(response.body).to.have.property("price").that.is.a("number");
        expect(response.body)
          .to.have.property("description")
          .that.is.a("string");
        expect(response.body).to.have.property("category").that.is.a("string");
        expect(response.body).to.have.property("image").that.is.a("string");
      });
    });
  });

  context("POST /products - Criação e Validação de Payload", () => {
    it("Criar um produto informando todos os dados obrigatórios e retornar 201 com o objeto persistido", () => {
      const produtoMassaDados = {
        title: faker.commerce.productName(),
        price: parseFloat(faker.commerce.price({ min: 10, max: 1000, dec: 2 })),
        description: faker.commerce.productDescription(),
        category: faker.helpers.arrayElement([
          "electronics",
          "jewelery",
          "men's clothing",
          "women's clothing",
        ]),
        image: faker.image.urlLoremFlickr({ category: "abstract" }),
      };

      cy.api({
        method: "POST",
        failOnStatusCode: false,
        url: `${baseUrl}/products`,
        body: produtoMassaDados,
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.be.oneOf([200, 201]);
        expect(response.body).to.be.an("object");
        expect(response.body).to.have.property("id").that.is.a("number");
        expect(response.body.title).to.eq(produtoMassaDados.title);
        expect(response.body.description).to.eq(produtoMassaDados.description);
        expect(response.body.category).to.eq(produtoMassaDados.category);
        expect(Number(response.body.price)).to.eq(produtoMassaDados.price);
        expect(response.body.image).to.eq(produtoMassaDados.image);
      });
    });

    it("Deve retornar 400 Bad Request ao enviar um JSON malformado/quebrado no Body", () => {
      cy.api({
        method: "POST",
        failOnStatusCode: false,
        url: `${baseUrl}/products`,
        body: "{ title: produto_sem_aspas, price: ",
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.eq(400);
      });
    });

    it("Deve retornar 400 Bad Request ao forçar um erro de Parse de JSON malformado", () => {
      cy.api({
        method: "POST",
        failOnStatusCode: false,
        url: `${baseUrl}/products`,
        headers: {
          "Content-Type": "application/json",
        },
        body: '{"title": "Produto Quebrado", "price": ',
      }).then((response) => {
        expect(response.status).to.eq(400);
      });
    });
  });

  context("PUT /products/{id} - Edição de Ativos", () => {
    it("Deve atualizar um produto com dados dinâmicos do Faker e retornar 200", () => {
      const payloadAtualizacao = {
        title: faker.commerce.productName(),
        price: parseFloat(faker.commerce.price({ min: 5, max: 500, dec: 2 })),
        description: faker.commerce.productDescription(),
        category: "electronics",
        image: faker.image.urlLoremFlickr({ category: "technics" }),
      };

      cy.api({
        method: "PUT",
        failOnStatusCode: false,
        url: `${baseUrl}/products/${idProdutoExistente}`,
        body: payloadAtualizacao,
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("object");
        expect(response.body).to.have.property("id");
        expect(response.body.title).to.eq(payloadAtualizacao.title);
        expect(Number(response.body.price)).to.eq(payloadAtualizacao.price);
        expect(response.body.description).to.eq(payloadAtualizacao.description);
      });
    });
  });

  context("DELETE /carts/{id} - Gerenciamento de Carrinho", () => {
    it("Deve excluir um carrinho ativo passando um ID dinâmico válido", () => {
      const idCarrinhoValido = faker.number.int({ min: 1, max: 10 });

      cy.api({
        method: "DELETE",
        failOnStatusCode: false,
        url: `${baseUrl}/carts/${idCarrinhoValido}`,
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.eq(200);

        if (response.body !== null && typeof response.body === "object") {
          expect(response.body).to.have.property("id");
        } else {
          expect(response.body).to.be.oneOf([null, "", "null"]);
        }
      });
    });

    it("Deve retornar 400 Bad Request ao passar caracteres inválidos na URL", () => {
      const idMalformadoInjetado = "id_texto_invalido_@#$%_null_void_NaN";

      cy.api({
        method: "DELETE",
        failOnStatusCode: false,
        url: `${baseUrl}/carts/${idMalformadoInjetado}`,
        headers: {
          "Content-Type": "application/json",
        },
      }).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body).to.have.property("status", "error");
        expect(response.body).to.have.property("message").that.is.a("string");
      });
    });
  });
});
