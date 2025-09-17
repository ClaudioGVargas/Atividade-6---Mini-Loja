import React, {useEffect, useState} from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Skeleton from "./components/Skeleton";
import {products as initialProducts} from "./data/products";
import "./styles/global.css";

export default function App(){
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(initialProducts);

  // Useeffect
  useEffect(()=>{
    const t = setTimeout(()=> setLoading(false), 1000);
    return ()=> clearTimeout(t);
  },[]);

  function addToCart(p){ setCart(prev=>[...prev,p]); }

  return (
    <>
      <Navbar cartCount={cart.length} />
      <main className="container" style={{paddingTop:16}}>
        <section className="products-grid" aria-label="Produtos">
          {products.map(p=>(
            <ProductCard key={p.id} product={p} onAdd={addToCart} loading={loading} />
          ))}
        </section>
      </main>
    </>
  );
}
