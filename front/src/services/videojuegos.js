import axios from "axios";
const urlBase = "http://localhost:3001/api/videojuegos";

let token = null;

const setToken = (newToken) => {
  token = `Bearer ${newToken}`;
};

//Cambiar esto por versiones asycc
const getAll = () => axios.get(urlBase).then((respuesta) => respuesta.data);

const create = async (newObject) => {
  const config = {
    headers: { Authorization: token },
  };

  const respuesta = await axios.post(urlBase, newObject, config);
  return respuesta.data;
};

const remove = (id) =>
  axios.delete(`${urlBase}/${id}`).then((respuesta) => respuesta.data);

const edit = (id, updatedObject) =>
  axios
    .put(`${urlBase}/${id}`, updatedObject)
    .then((respuesta) => respuesta.data);

export default {
  getAll,
  create,
  remove,
  edit,
  setToken,
};
