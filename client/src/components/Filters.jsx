const field = "rounded-md border border-slate-300 bg-white px-3 py-2";

export default function Filters({ filters, categories, onChange }) {
  const set = (e) => onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <input
        className={field}
        name="search"
        type="search"
        placeholder="Пошук за назвою"
        value={filters.search}
        onChange={set}
      />
      <select
        className={field}
        name="category"
        value={filters.category}
        onChange={set}
      >
        <option value="all">Всі категорії</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select className={field} name="sort" value={filters.sort} onChange={set}>
        <option value="default">Без сортування</option>
        <option value="cheap">Спочатку дешеві</option>
        <option value="expensive">Спочатку дорогі</option>
      </select>
    </div>
  );
}
