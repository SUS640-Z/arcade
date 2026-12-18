import Main from "./components/Main";
import Header from "./components/Header";
import videojuegosService from "./services/videojuegos";
import { useEffect, useState } from "react";

function App() {
  const [videojuegos, setVideojuegos] = useState([]);

  const [verLogin, setVerLogin] = useState(false);

  const llamarVideojuegos = async () => {
    const respuesta = await videojuegosService.getAll();
    setVideojuegos(respuesta);
  };

  useEffect(() => {
    llamarVideojuegos();
  }, []);

  return (
    <>
      <Header
        verLogin={verLogin}
        setVerLogin={setVerLogin}
        titulo="Novato Arcade"
        boton="Iniciar Sesion"
      ></Header>
      <Main
        verLogin={verLogin}
        setVerLogin={setVerLogin}
        videojuegos={videojuegos}
        setVideojuegos={setVideojuegos}
      />
    </>
  );
}

export default App;
