const bcrypt = require('bcrypt')
const { test, after, beforeEach, describe } = require("node:test");
const assert = require("node:assert");
const mongoose = require("mongoose");
const supertest = require("supertest");
const helper = require("./usuarios_helper");
const app = require("../app");
const api = supertest(app);

const Usuario = require("../models/usuario");


describe('Debe inicializarse un usuario en la base de datos', () => {
  beforeEach(async () => {
   await Usuario.deleteMany({});

    const passwordHash = await bcrypt.hash('12345', 10)
    const usuario = new Usuario({ nombre: 'admin', passwordHash })

    await usuario.save()
  })

  test("Creacion de un nuevo usuario", async () => {
    const usuariosIniciales = await helper.usuariosDB()

    const nuevoUsuario = {
      nombre: 'Jose',
      password: 's777',
    }

    await api
      .post('/api/usuarios')
      .send(nuevoUsuario)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const usuariosFinales = await helper.usuariosDB()
    assert.strictEqual(usuariosFinales.length, usuariosIniciales.length + 1)

    const usuarios = usuariosFinales.map(u => u.nombre)
    assert(usuarios.includes(nuevoUsuario.nombre))
  })

})