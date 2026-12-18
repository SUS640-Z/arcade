import snorlax from "../assets/snorlax.png";

const Informacion = ({ usuario }) => (
  <section className="rounded-2xl p-6 border border-slate-600 bg-linear-to-r from-slate-900 to-cyan-900 flex items-center justify-between">
    <div>
      <p className="text-amber-400 font-semibold">
        Bienvenido {usuario && usuario.nombre}
      </p>
      <h1 className="text-4xl vt323-regular">Mis Juegos</h1>
      <p>Lista de todos los juegos que probado</p>
    </div>
    <img className="w-20 h-20 bg-center bg-cover" src={snorlax} />
  </section>
);

export default Informacion;
