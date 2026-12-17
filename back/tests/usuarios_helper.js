const Usuario = require('../models/usuario')


const usuariosDB = async () => {
  const usuarios = await Usuario.find({})
  return usuarios.map(usuario => usuario.toJSON())
}

module.exports = {
usuariosDB
}