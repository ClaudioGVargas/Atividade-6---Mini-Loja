import { useEffect, useState } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./theme";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Skeleton from "./components/Skeleton";
import { products } from "./data/products";

export default function App() {
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    setDark(saved);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  function toggleTheme() {
    setDark((d) => {
      const newTheme = !d;
      localStorage.setItem("theme", newTheme ? "dark" : "light");
      return newTheme;
    });
  }

  function addToCart(product) {
    setCart((c) => [...c, product]);
  }

  return (
    <ThemeProvider theme={dark ? darkTheme : lightTheme}>
      <Navbar cartCount={cart.length} toggleTheme={toggleTheme} dark={dark} />
      <main style={{ paddingTop: "96px", paddingLeft: "1rem", paddingRight: "1rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "1.5rem",
            justifyItems: "center",
          }}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
            : products.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={() => addToCart(p)} />
              ))}
        </div>
      </main>
    </ThemeProvider>
  );
}
