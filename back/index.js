const app = require("./app");
const config = require("./utils/config");
const logger = require("./utils/logger");


app.listen(config.PORT, () => {
  logger.info(`El servidor esta corriendo en el puerto ${config.PORT}`);
});