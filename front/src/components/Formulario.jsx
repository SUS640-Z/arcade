import { useState } from "react";
import videojuegosService from "../services/videojuegos";

const Formulario = ({
  videojuegos,
  setVideojuegos,
  nombre,
  rango,
  setNombre,
  setRango,
}) => {
  const [error, setError] = useState(false);
  const [mensajeError, setMensajeError] = useState(false);

  const addVideojuego = async (e) => {
    e.preventDefault();

    if (nombre.trim() === "") {
      setError(true);
      setMensajeError("No puedes añadir videojuegos sin nombre");
      return;
    }

    setError(false);
    const videojuegoData = videojuegos.find(
      (videojuego) => videojuego.nombre === nombre,
    );

    if (!videojuegoData) {
      try {
        const nuevoVideojuego = await videojuegosService.create({
          nombre,
          rango,
        });
        setVideojuegos(videojuegos.concat(nuevoVideojuego));
        setNombre("");
        setRango("D");
      } catch (falla) {
        console.log(falla);
      }
    } else {
      try {
        const datosActualizados = { nombre, rango };
        await videojuegosService.edit(videojuegoData.id, datosActualizados);
        setVideojuegos(
          videojuegos.map((videojuego) =>
            videojuego.id !== videojuegoData.id
              ? videojuego
              : { ...videojuego, ...datosActualizados },
          ),
        );
        setNombre("");
        setRango("D");
      } catch (falla) {
        console.log(falla);
      }
    }
  };

  return (
    <section className="bg-slate-800 rounded-2xl p-6 border border-slate-600 flex flex-col gap-4">
      <h2 className="text-3xl vt323-regular">Añadir Juego</h2>
      <form className="flex flex-col gap-4" onSubmit={addVideojuego}>
        <label className="flex flex-col gap-2">
          Nombre
          <input
            type="text"
            onChange={(e) => {
              setNombre(e.target.value);
            }}
            value={nombre}
            placeholder="Ej. New Super Mario Bros"
            className="bg-slate-900/80 rounded-lg py-2 px-4 hover:border-cyan-300 hover:border outline-none"
          />
        </label>
        <label className="flex flex-col gap-2">
          Rango
          <select
            value={rango}
            onChange={(e) => setRango(e.target.value)}
            className="bg-slate-900/80 rounded-lg py-2 px-4 outline-none hover:border hover:border-cyan-300"
          >
            <option value="S">S</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </label>
        <button
          className="bg-cyan-400 text-slate-950 rounded-lg py-2 cursor-pointer hover:bg-cyan-300"
          type="submit"
        >
          Guardar
        </button>
      </form>
      <div
        className={`border rounded-2xl px-4 py-2 border-red-300/40 bg-red-300/10 text-erro items-center gap-2 text-red-300 ${error ? "flex" : "hidden"}`}
      >
        <img src="/alert.svg" className="w-8 h-8" />
        <p className="text-red-300">{mensajeError}</p>
      </div>
    </section>
  );
};

export default Formulario;
