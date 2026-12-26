import CartItem from "./CartItem";
import Checkout from "./Checkout";

export default function Cart({ cart, total, onQty, onRemove, onOrder }) {
  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4 md:sticky md:top-20 md:self-start">
      <h2 className="mb-3 text-xl font-bold">Кошик</h2>
      {cart.length === 0 && (
        <p className="text-sm text-slate-500">
          Кошик порожній. Додайте товар зі списку.
        </p>
      )}
      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onQty={onQty}
          onRemove={onRemove}
          onOrder={onOrder}
        />
      ))}
      <p className="mt-3 font-bold">Разом: {total} грн</p>
      {cart.length > 0 && <Checkout total={total} onOrder={onOrder} />}
    </aside>
  );
}
