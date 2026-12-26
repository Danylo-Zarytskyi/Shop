const questions = [
  { q: "Як зробити замовлення?", a: "Додайте товари в кошик. Оформлення з’явиться пізніше." },
  { q: "Скільки чекати доставку?", a: "Зазвичай 1–3 дні." },
  { q: "Чи можна повернути товар?", a: "Так, протягом 14 днів, якщо збережено вигляд і комплект." },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-10">
      <h2 className="mb-3 text-2xl font-bold">Часті питання</h2>
      {questions.map((item) => (
        <details key={item.q} className="border-b border-slate-300 py-3">
          <summary className="cursor-pointer font-semibold">{item.q}</summary>
          <p className="mt-2">{item.a}</p>
        </details>
      ))}
    </section>
  );
}
