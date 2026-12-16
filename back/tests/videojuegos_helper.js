const Videojuego = require('../models/videojuego')

const videojuegosIniciales = [
  {
    nombre: 'Super Mario',
     rango: "C",
  },
  {
    nombre: 'Pokemon',
     rango: "B",
  },
  {
    nombre: "Kirby",
    rango: "A",
  },
]

const videojuegosDB = async () => {
  const videojuegos = await Videojuego.find({})
  return videojuegos.map(videojuegos => videojuegos.toJSON())
}

module.exports = {
  videojuegosIniciales, videojuegosDB
}