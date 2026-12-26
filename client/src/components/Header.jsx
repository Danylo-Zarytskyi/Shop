export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 py-4">
        <a className="font-extrabold" href="#top">Розетка вдома</a>
        <nav className="flex gap-5">
          <a className="hover:text-amber-300" href="#catalog">Каталог</a>
          <a className="hover:text-amber-300" href="#delivery">Доставка</a>
          <a className="hover:text-amber-300" href="#faq">Питання</a>
        </nav>
      </div>
    </header>
  );
}
