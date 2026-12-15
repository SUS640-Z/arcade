import Formulario from "./Formulario";
import Informacion from "./Informacion";
import Videojuegos from "./Videojuegos";

import {useEffect,useState } from 'react';

const Main = ({ videojuegos, setVideojuegos }) => {
  const [nombre, setNombre] = useState("");
  const [rango, setRango] = useState("D");
  
  return (
    <main className="flex flex-col gap-4">
      <Informacion />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <Formulario videojuegos={videojuegos} setVideojuegos={setVideojuegos} nombre={nombre} setNombre={setNombre} rango={rango} setRango={setRango} />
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
