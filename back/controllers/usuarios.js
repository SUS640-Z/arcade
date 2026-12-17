const bcrypt = require('bcrypt')
const usuariosRouter = require("express").Router();
const Usuario = require("../models/usuario");


usuariosRouter.get('/', async (peticion, respuesta) => {
  const usuarios = await Usuario.find({}).populate('videojuegos',{nombre:1,rango:1})
  respuesta.json(usuarios)
})


usuariosRouter.post('/', async (peticion, respuesta) => {
  const { nombre, password} = peticion.body

  const rondas = 10
  const passwordHash = await bcrypt.hash(password, rondas)

  const usuario = new Usuario({
    nombre,
    passwordHash,
  })

  const usuarioGuardado = await usuario.save()

  respuesta.status(201).json(usuarioGuardado)
})

module.exports = usuariosRouter