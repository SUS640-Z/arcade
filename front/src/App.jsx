let videojuegos = [
  {
    nombre: "New Super Mario Bros",
    rango: "A",
  },
  {
    nombre: "Yo kai wacth",
    rango: "S",
  },
  {
    nombre: "Pokemon Sol",
    rango: "A",
  },
  {
    nombre: "Pokemon UltraSol",
    rango: "S",
  },
];

const Header = ({ titulo, estado }) => (
  <header className="flex items-center justify-between border-b border-slate-800 p-6 flex-wrap">
    <div className="flex items-center gap-2">
      <img className="w-10 h-10" src="../public/hongo.svg" />
      <span className="font-bold text-2xl sm:text-3xl vt323-regular">
        {titulo}
      </span>
    </div>
    <div className="bg-sky-950 rounded-full border border-sky-800/50 flex gap-2 items-center px-3 py-1 font-medium">
      <span className="rounded-full h-2 w-2 bg-emerald-500" />
      <span>{estado}</span>
    </div>
  </header>
);

const Informacion = () => (
  <section className="bg-slate-800 rounded-2xl p-6 border border-slate-600">
    <p className="text-amber-400 font-semibold">Biblioteca Personal</p>
    <h1 className="text-3xl vt323-regular">Mis Juegos</h1>
    <p>Lista de todos los juegos que probado</p>
  </section>
);

const Formulario = () => (
  <section className="bg-slate-800 rounded-2xl p-6 border border-slate-600 flex flex-col gap-4">
    <h2 className="text-3xl vt323-regular">Añadir Juego</h2>
    <form className="flex flex-col gap-4">
      <label className="flex flex-col gap-2">
        Nombre
        <input
          type="text"
          placeholder="Ej. New Super Mario Bros"
          className="bg-slate-900/80 rounded-lg py-2 px-4"
        />
      </label>
      <label className="flex flex-col gap-2">
        Rango
        <select className="bg-slate-900/80 rounded-lg py-2 px-4">
          <option value="S">S</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="D">D</option>
          <option value="E">E</option>
        </select>
      </label>
      <button
        className="bg-cyan-400 text-slate-950 rounded-lg py-2 cursor-pointer"
        type="submit"
      >
        Guardar
      </button>
    </form>
  </section>
);

const Videojuegos = ({videojuegos}) => (
  <section className="bg-slate-800 rounded-2xl p-6 border border-slate-600 gap-4 flex flex-col">
    <div className="flex items-center justify-between border-b border-slate-600 pb-4">
      <h2 className="text-3xl vt323-regular">Videojuegos</h2>
      <p className="bg-slate-900 px-2 py-1 rounded-full border border-slate-600 text-slate-300">
        26 juegos
      </p>
    </div>
    <div className="flex flex-col gap-2">
      {videojuegos.map(videojuego => <Videojuego rango={videojuego.rango} nombre={videojuego.nombre}/>)}
    </div>
  </section>
);

const Videojuego = ({ nombre, rango }) => (
  <article className="bg-slate-700 flex justify-between items-center p-4 rounded-2xl border border-slate-600">
    <div className="flex items-center gap-2">
      <img src="https://via.placeholder.com/50" />
      <p>{nombre}</p>
    </div>
    <div className="flex gap-2">
      <button>E</button>
      <button>X</button>
      <div className="bg-amber-400 text-slate-900 w-11 h-11 flex justify-center items-center text-4xl font-extrabold rounded-xl vt323-regular">
        {rango}
      </div>
    </div>
  </article>
);

const Main = ({videojuegos}) => (
  <main className="flex flex-col gap-4">
    <Informacion />
    <div className="flex flex-col gap-4">
      <Formulario />
      <Videojuegos videojuegos={videojuegos} />
    </div>
  </main>
);

function App() {
  return (
    <>
      <Header titulo="Novato Arcade" estado="En linea"></Header>
      <Main videojuegos={videojuegos} />
    </>
  );
}

export default App;
