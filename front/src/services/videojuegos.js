import axios from "axios";
const urlBase = "/api/videojuegos";


//Cambiar esto por versiones asycc
const getAll = () => axios.get(urlBase).then((respuesta) => respuesta.data);

const create = (newObject) => axios.post(urlBase, newObject).then((respuesta) => respuesta.data);

const remove = (id) => axios.delete(`${urlBase}/${id}`).then((respuesta) => respuesta.data);

const edit = (id, updatedObject) => axios.put(`${urlBase}/${id}`, updatedObject).then((respuesta) => respuesta.data);

export default {
  getAll,
  create,
  remove,
  edit
};