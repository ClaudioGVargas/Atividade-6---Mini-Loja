import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Skeleton from "./components/Skeleton";
import { products } from "./data/products";
import "./index.css";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    setDark(saved);
    if (saved) document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  function toggleTheme() {
    setDark((d) => {
      const newTheme = !d;
      localStorage.setItem("theme", newTheme ? "dark" : "light");
      document.documentElement.classList.toggle("dark", newTheme);
      return newTheme;
    });
  }

  function addToCart(product) {
    setCart((c) => [...c, product]);
  }

  return (
    <>
      <Navbar cartCount={cart.length} toggleTheme={toggleTheme} dark={dark} />

      <main className="pt-16 px-4">
        <section
          className="grid gap-6 justify-center grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]"
          aria-label="Lista de produtos"
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
            : products.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={() => addToCart(p)} />
              ))}
        </section>
      </main>
    </>
  );
}

