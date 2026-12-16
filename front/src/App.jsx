import Main from "./components/Main";
import Header from "./components/Header";
import videojuegosService from "./services/videojuegos";
import { useEffect, useState } from "react";

function App() {
  const [videojuegos, setVideojuegos] = useState([]);

  const llamarVideojuegos = async () => {
    const respuesta = await videojuegosService.getAll();
    console.log(respuesta);
    setVideojuegos(respuesta);
  };

  useEffect(() => {
    llamarVideojuegos();
  }, []);

  return (
    <>
      <Header titulo="Novato Arcade" estado="En linea"></Header>
      <Main videojuegos={videojuegos} setVideojuegos={setVideojuegos} />
    </>
  );
}

export default App;
