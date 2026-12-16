const { test, after, beforeEach, describe } = require("node:test");
const assert = require("node:assert");
const mongoose = require("mongoose");
const supertest = require("supertest");
const helper = require("./videojuegos_helper");
const app = require("../app");
const api = supertest(app);

const Videojuego = require("../models/videojuego");

beforeEach(async () => {
  await Videojuego.deleteMany({});

  const objetosVideojuegos = helper.videojuegosIniciales.map(
    (videojuego) => new Videojuego(videojuego),
  );
  const listaPrometida = objetosVideojuegos.map((videojuego) => videojuego.save());
  await Promise.all(listaPrometida);
});

describe("Estado Inial", () => {
  test("Videojuegos retorna un JSON", async () => {
    await api
      .get("/api/videojuegos")
      .expect(200)
      .expect("Content-Type", /application\/json/);
  });

  test("Todos mis videojuegos se guardaron", async () => {
    const response = await api.get("/api/videojuegos");

    assert.strictEqual(response.body.length, helper.videojuegosIniciales.length);
  });

});