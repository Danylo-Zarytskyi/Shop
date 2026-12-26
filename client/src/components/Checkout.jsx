import { useState } from "react";

export default function Checkout({ total, onOrder }) {
  const [form, setForm] = useState({ name: "", phone: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name.length < 2) {
      alert("Введіть ім'я");
      return;
    }
    console.log(form, total);
    onOrder();
  };

  return (
    <form className="mt-4 flex flex-col gap-2" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Ім’я"
        className="rounded-md border px-3 py-2"
        onChange={handleChange}
        value={form.name}
      />
      <input
        name="phone"
        placeholder="Телефон"
        className="rounded-md border px-3 py-2"
        onChange={handleChange}
        value={form.phone}
      />
      <button className="rounded-md bg-blue-700 py-2 text-white">
        Замовити на {total} грн
      </button>
    </form>
  );
}
