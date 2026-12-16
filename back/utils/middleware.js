const logger = require('./logger')

const requestLogger = (peticion, respuesta, next) => {
  logger.info('Metodo:', peticion.method)
  logger.info('Dirrecion:  ', peticion.path)
  logger.info('Contenido:  ', peticion.body)
  logger.info('-------------------------------')
  next()
}




module.exports = {
  requestLogger
}