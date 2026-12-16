import Videojuego from "./Videojuego";

const Videojuegos = ({ videojuegos,setRango,setNombre,setVideojuegos}) => (
  <section className="bg-slate-800 rounded-2xl p-6 border border-slate-600 gap-4 flex flex-col lg:grow-1">
    <div className="flex items-center justify-between border-b border-slate-600 pb-4">
      <h2 className="text-3xl vt323-regular">Videojuegos</h2>
      <p className="bg-slate-900 px-2 py-1 rounded-full border border-slate-600 text-slate-300 font-bold">
        {videojuegos.length} juegos
      </p>
    </div>
    <div className="flex flex-col gap-2">
      {videojuegos.map((videojuego) => (
        <Videojuego
          videojuegos={videojuegos}
          setVideojuegos={setVideojuegos}
          rango={videojuego.rango}
          nombre={videojuego.nombre}
          key={videojuego.id}
          id={videojuego.id}
          setNombre={setNombre}
          setRango={setRango}
        />
      ))}
    </div>
  </section>
);


export default Videojuegos