const videojuegosRouter = require("express").Router();
const Videojuego = require("../models/videojuego");
const Usuario = require("../models/usuario");
const jwt = require("jsonwebtoken");
const config = require("../utils/config");

const getTokenFrom = (peticion) => {
  const autorizacion = peticion.get("authorization");
  if (autorizacion && autorizacion.startsWith("Bearer ")) {
    return autorizacion.replace("Bearer ", "");
  }
  return null;
};

videojuegosRouter.get("/", async (solicitud, respuesta) => {
  const videojuegos = await Videojuego.find({});
  respuesta.json(videojuegos);
});

// Busqueda de un videojuego
videojuegosRouter.get("/:id", async (solicitud, respuesta) => {
  const videojuego = await Videojuego.findById(solicitud.params.id);
  if (videojuego) {
    respuesta.json(videojuego);
  } else {
    respuesta.status(404).end();
  }
});

videojuegosRouter.post("/", async (solicitud, respuesta) => {
  const { nombre, rango } = solicitud.body;

  const tokenDecodificado = jwt.verify(getTokenFrom(solicitud), config.SECRET);
  if (!tokenDecodificado.id) {
    return respuesta.status(401).json({ error: "Token Invalido" });
  }

  const usuario = await Usuario.findById(tokenDecodificado.id);

  if (!nombre || !rango) {
    return respuesta.status(400).json({ error: "Falta nombre o rango" });
  }

  const existe = await Videojuego.findOne({ nombre });

  if (existe) {
    return respuesta.status(409).json({ error: "Nombre duplicado" });
  }

  if (
    rango !== "S" &&
    rango !== "A" &&
    rango !== "B" &&
    rango !== "C" &&
    rango !== "D"
  ) {
    return respuesta.status(409).json({ error: "No se acepta este rango" });
  }

  const videojuego = new Videojuego({
    nombre,
    rango,
    usuario: usuario.id,
  });

  const videojuegoGuardado = await videojuego.save();
  usuario.videojuegos = usuario.videojuegos.concat(videojuegoGuardado._id);
  await usuario.save();
  respuesta.status(201).json(videojuegoGuardado);
});

videojuegosRouter.delete("/:id", async (solicitud, respuesta) => {
  await Videojuego.findByIdAndDelete(solicitud.params.id);
  respuesta.status(204).end();
});

videojuegosRouter.put("/:id", async (solicitud, respuesta) => {
  const { nombre, rango } = solicitud.body;

  if (
    rango !== "S" &&
    rango !== "A" &&
    rango !== "B" &&
    rango !== "C" &&
    rango !== "D"
  ) {
    return respuesta.status(409).json({ error: "No se acepta este rango" });
  }

  const videojuego = {
    nombre,
    rango,
  };

  try {
    const videojuegoActualizado = await Videojuego.findByIdAndUpdate(
      solicitud.params.id,
      videojuego,
      { new: true },
    );
    respuesta.json(videojuegoActualizado);
  } catch (error) {
    next(error);
  }
});

module.exports = videojuegosRouter;
