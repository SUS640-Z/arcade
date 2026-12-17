const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const iniciarSesionRouter = require('express').Router()
const Usuario = require('../models/usuario')
const config = require("../utils/config")


iniciarSesionRouter.post('/', async (peticion, respuesta) => {
  const { nombre, password } = peticion.body

  const usuario = await Usuario.findOne({ nombre })
  const passwordCorrect = usuario === null
    ? false
    : await bcrypt.compare(password, usuario.passwordHash)

  if (!(usuario && passwordCorrect)) {
    return respuesta.status(401).json({
      error: 'Nombre o contraseña invalidos'
    })
  }

  const tokenUsuario = {
    nombre: usuario.nombre,
    id: usuario._id,
  }

  const token = jwt.sign(tokenUsuario, config.SECRET,{ expiresIn: 60*60 })

  respuesta
    .status(200)
    .send({ token, nombre: usuario.nombre,})
})

module.exports = iniciarSesionRouter