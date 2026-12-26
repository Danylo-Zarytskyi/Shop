export default function Hero() {
  return (
    <section id="top" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="mb-4 max-w-[14ch] text-4xl font-bold leading-tight md:text-6xl">
          Техніка, яка працює, поки працюєте ви
        </h1>
        <p className="mb-8 text-lg text-slate-300">Миші, монітори, звук і ноутбуки для дому та навчання.</p>
        <a className="inline-block rounded-md bg-amber-300 px-6 py-3 font-bold text-slate-900" href="#catalog">
          Перейти до каталогу
        </a>
      </div>
    </section>
  );
}
