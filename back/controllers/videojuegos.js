const videojuegosRouter = require("express").Router();
//const Videojuego = require("../models/contacto");

videojuegosRouter.get("/",(solicitud, respuesta) => {
respuesta.send("Api videojuegos")
});

module.exports = videojuegosRouter;