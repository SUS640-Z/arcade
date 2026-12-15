const Header = ({ titulo, estado }) => (
  <header className="flex items-center justify-between border-b border-slate-800 p-6 flex-wrap">
    <div className="flex items-center gap-2">
      <img className="w-10 h-10" src="/hongo.svg" />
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


export default Header