const Header = ({ titulo, boton, setVerLogin}) => (
  <header className="flex items-center justify-between border-b border-slate-800 p-6 flex-wrap">
    <div className="flex items-center gap-2">
      <img className="w-10 h-10" src="/hongo.svg" />
      <span className="font-bold text-2xl sm:text-3xl vt323-regular">
        {titulo}
      </span>
    </div>
    <div className="bg-sky-950 rounded-2xl border border-sky-800/50 flex gap-2 items-center px-2 py-2 font-small hover:bg-sky-800/50 curso cursor-pointer">
      <button
        onClick={() => {
          setVerLogin(true);
        }}
      >
        {boton}
      </button>
    </div>
  </header>
);

export default Header;
