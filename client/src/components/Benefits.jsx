const items = [
  { title: "Доставка по Україні", text: "Відправляємо поштою у ваше відділення." },
  { title: "Оплата при отриманні", text: "Спочатку огляньте товар, потім платіть." },
  { title: "Гарантія", text: "Обміняємо товар, якщо виявиться заводський брак." },
];

export default function Benefits() {
  return (
    <section id="delivery" className="scroll-mt-16 bg-amber-300 py-8">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title}>
            <h3 className="font-bold">{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
