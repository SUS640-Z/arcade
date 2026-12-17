const logger = require("./logger");

const requestLogger = (peticion, respuesta, next) => {
  logger.info("Metodo:", peticion.method);
  logger.info("Dirrecion:  ", peticion.path);
  logger.info("Contenido:  ", peticion.body);
  logger.info("-------------------------------");
  next();
};

const dirreccionDesconocida = (peticion, respuesta) => {
  respuesta.status(404).send({ error: "Dirreccion Desconocida" });
};

const manejadorErrores = (error, peticion, respuesta, next) => {
  logger.error(error.message);

  if (error.nombre === "CastError") {
    return respuesta.status(400).send({ error: "malformatted id" });
  } else if (error.nombre === "ValidationError") {
    return respuesta.status(400).json({ error: error.message });
  } else if (
    error.name === "MongoServerError" &&
    error.message.includes("E11000 duplicate key error")
  ) {
    return respuesta
      .status(400)
      .json({ error: "expected `username` to be unique" });
  } else if (error.name === "JsonWebTokenError") {
    return respuesta.status(401).json({ error: "Token Invalido" });
  } else if (error.name === 'TokenExpiredError') {
     return respuesta.status(401).json({
       error: 'token expired'
     })
   }
  next(error);
};

module.exports = {
  requestLogger,
  dirreccionDesconocida,
  manejadorErrores,
};
