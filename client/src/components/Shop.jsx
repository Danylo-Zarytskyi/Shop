import { useEffect, useState } from "react";
import { products } from "../data/products";
import Filters from "./Filters";
import ProductList from "./ProductList";
import Cart from "./Cart";

const categories = [...new Set(products.map((p) => p.category))];

export default function Shop() {
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    sort: "default",
  });
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");

    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  }); // [{ id, title, price, qty }]

  let visible = products;

  if (filters.category !== "all") {
    visible = visible.filter(
      (product) => product.category === filters.category,
    );
  }
  if (filters.sort === "cheap") {
    visible = [...visible].sort((a, b) => a.price - b.price);
  }
  if (filters.sort === "expensive") {
    visible = [...visible].sort((a, b) => b.price - a.price);
  }
  if (filters.search) {
    visible = visible.filter((product) =>
      product.title.toLowerCase().includes(filters.search.toLowerCase()),
    );
  }

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const changeQty = (id, delta) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  let total = 0;
  for (const item of cart) {
    total += item.price * item.qty;
  }

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const clearCart = () => {
    setCart([]);
  };
  return (
    <div
      id="catalog"
      className="mx-auto grid max-w-6xl scroll-mt-20 gap-6 px-6 py-8 md:grid-cols-[1fr_300px]"
    >
      <main>
        <Filters
          filters={filters}
          categories={categories}
          onChange={setFilters}
        />
        <ProductList products={visible} onAdd={addToCart} />
      </main>
      <Cart
        cart={cart}
        total={total}
        onQty={changeQty}
        onRemove={removeFromCart}
        onOrder={clearCart}
      />
    </div>
  );
}
