const mongoose = require('mongoose')

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    unique: true
  },
  passwordHash: String,
  videojuegos: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Videojuego'
    }
  ]
});


usuarioSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
    // el passwordHash no debe mostrarse
    delete returnedObject.passwordHash
  }
})

const Usuario = mongoose.model("Usuario", usuarioSchema);


module.exports = Usuario