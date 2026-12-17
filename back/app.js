const config = require("./utils/config");
const express = require("express");
const app = express();
const cors = require("cors");
const videojuegosRouter = require("./controllers/videojuegos.js");
const usuariosRouter = require("./controllers/usuarios.js");
const iniciarSesionRouter = require("./controllers/iniciarSesion.js");
const middleware = require("./utils/middleware");
const logger = require("./utils/logger");
const mongoose = require("mongoose");


mongoose.set("strictQuery", false);
logger.info("Conectando a", config.MONGODB_URI);


async function conectarMongoDB() {
  try {
    await mongoose.connect(config.MONGODB_URI);
    logger.info("Conectado a MongoDB");
  } catch (error) {
    logger.error("Error conectandose a MongoDB:", error.message);
  }
}

conectarMongoDB();

//Permitir Conexiones a otras dirrecciones
app.use(cors());

//Solicitar a dist el uso de la estructura web
app.use(express.static("dist"));

//Permite entender los json de las peticiones
app.use(express.json());

//Imprime en consola el tipo de solicitud, contenido
app.use(middleware.requestLogger);
app.use("/api/videojuegos", videojuegosRouter);
app.use("/api/usuarios", usuariosRouter);
app.use("/api/iniciarSesion", iniciarSesionRouter);


app.use(middleware.dirreccionDesconocida);
app.use(middleware.manejadorErrores)

module.exports = app
