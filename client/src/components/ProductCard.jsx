export default function ProductCard({ product, onAdd }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{product.category}</p>
      <h3 className="mt-1 text-lg font-semibold">{product.title}</h3>
      <p className="my-3 font-bold">{product.price} грн</p>
      <button className="w-full cursor-pointer rounded-md bg-blue-700 py-2 text-white hover:bg-blue-800" onClick={() => onAdd(product)}>
        Додати в кошик
      </button>
    </article>
  );
}
