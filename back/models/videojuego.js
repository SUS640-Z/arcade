const mongoose = require("mongoose");

const videojuegoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    minLength: 3,
  },
  rango: String,
  usuario: String,
});


videojuegoSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model("Videojuego", videojuegoSchema);