import axios from "axios";
const baseUrl = "http://localhost:3001/api/iniciarSesion";

const login = async (credenciales) => {
  const respuesta = await axios.post(baseUrl, credenciales);
  return respuesta.data;
};

export default { login };
