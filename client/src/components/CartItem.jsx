const btn = "size-8 cursor-pointer rounded-md border border-slate-300";

export default function CartItem({ item, onQty, onRemove }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span className="flex-1">{item.title}</span>
      <button className={btn} onClick={() => onQty(item.id, -1)} aria-label="Менше">−</button>
      <b>{item.qty}</b>
      <button className={btn} onClick={() => onQty(item.id, 1)} aria-label="Більше">+</button>
      <button className={btn} onClick={() => onRemove(item.id)} aria-label="Видалити">×</button>
    </div>
  );
}
