import { useState } from "react";
import loginService from "../services/inicioSesion";
import videojuegosService from "../services/videojuegos";

const IniciarSesion = ({
  nombreUsuario,
  password,
  setNombreUsuario,
  setPassword,
  setUsuario,
  setVerLogin,
}) => {
  const [error, setError] = useState(false);
  const [mensajeError, setMensajeError] = useState("");

  const manejarIniciarSesion = async (e) => {
    e.preventDefault();

    try {
      const usuario = await loginService.login({
        nombre: nombreUsuario,
        password,
      });

      window.localStorage.setItem(
        "inicioSesionNovatoArcadeUsuario",
        JSON.stringify(usuario),
      );

      setUsuario(usuario);
      videojuegosService.setToken(usuario.token);
      setNombreUsuario("");
      setPassword("");
    } catch {
      setError(true);
      setMensajeError("Credenciales Incorrectas");
      setTimeout(() => {
        setError(false);
      }, 5000);
    }
  };

  return (
    <section className="bg-slate-800 rounded-2xl p-6 border border-slate-600 flex flex-col gap-4">
      <p className="text-3xl vt323-regular">Iniciar Sesion</p>
      <form onSubmit={manejarIniciarSesion} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          Nombre
          <input
            onChange={(e) => {
              setNombreUsuario(e.target.value);
            }}
            placeholder="Ej. SuperAdmin"
            className="bg-slate-900/80 rounded-lg py-2 px-4 hover:border-cyan-300 hover:border outline-none"
            type="text"
            value={nombreUsuario}
          />
        </label>
        <label className="flex flex-col gap-2">
          Contraseña
          <input
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="bg-slate-900/80 rounded-lg py-2 px-4 hover:border-cyan-300 hover:border outline-none"
            type="password"
            value={password}
          />
        </label>
        <button
          className="bg-cyan-400 text-slate-950 rounded-lg py-2 cursor-pointer hover:bg-cyan-300"
          type="submit"
        >
          Iniciar
        </button>
        <button
          onClick={() => {
            setVerLogin(false);
          }}
          className="bg-cyan-400 text-slate-950 rounded-lg py-2 cursor-pointer hover:bg-cyan-300"
          type="button"
        >
          Cancelar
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

export default IniciarSesion;
