import ProductCard from "./ProductCard";

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <p className="text-slate-500">Нічого не знайдено. Змініть пошук або категорію.</p>;
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}
