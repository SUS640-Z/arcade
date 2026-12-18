import Formulario from "./Formulario";
import Informacion from "./Informacion";
import Videojuegos from "./Videojuegos";
import IniciarSesion from "./IniciarSesion";
import videojuegosService from "../services/videojuegos";

import { useEffect, useState } from "react";

const Main = ({ videojuegos, setVideojuegos, verLogin, setVerLogin }) => {
  const [nombre, setNombre] = useState("");
  const [rango, setRango] = useState("D");
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const loggedUsuarioJSON = window.localStorage.getItem(
      "inicioSesionNovatoArcadeUsuario",
    );
    if (loggedUsuarioJSON) {
      const loggedUsuario = JSON.parse(loggedUsuarioJSON);
      setUsuario(loggedUsuario);
      videojuegosService.setToken(loggedUsuario.token);
    }
  }, []);

  return (
    <main className="flex flex-col gap-4">
      <Informacion usuario={usuario} />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        {verLogin && !usuario && (
          <IniciarSesion
            nombreUsuario={nombreUsuario}
            password={password}
            setNombreUsuario={setNombreUsuario}
            setPassword={setPassword}
            setUsuario={setUsuario}
            setVerLogin={setVerLogin}
            verLogin={verLogin}
          />
        )}
        {usuario && (
          <Formulario
            videojuegos={videojuegos}
            setVideojuegos={setVideojuegos}
            nombre={nombre}
            setNombre={setNombre}
            rango={rango}
            setRango={setRango}
          />
        )}
        <Videojuegos
          videojuegos={videojuegos}
          setVideojuegos={setVideojuegos}
          setNombre={setNombre}
          setRango={setRango}
        />
      </div>
    </main>
  );
};

export default Main;
