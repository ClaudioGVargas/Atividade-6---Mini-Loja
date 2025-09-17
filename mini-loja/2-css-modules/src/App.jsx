import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import styles from "./App.module.css"

import p1 from "./assets/produto1.png";
import p2 from "./assets/produto2.png";
import p3 from "./assets/produto3.png";
import p4 from "./assets/produto4.png";
import p5 from "./assets/produto5.png";
import p6 from "./assets/produto6.png";

const products = [
  {id:1, title:"Notebook HP", price:3800.00, rating:4.5, tag:"Novo", image:p1},
  {id:2, title:"Notebook Lenovo Ideapad", price:3700.00, rating:4.2, tag:"Novo", image:p2},
  {id:3, title:"Monitor Gamer Samsung Odyssey", price:2400.00, rating:4.8, tag:"Novo", image:p3},
  {id:4, title:"Notebook Lenovo V14", price:2300.00, rating:4.4, tag:"Novo", image:p4},
  {id:5, title:"Monitor Gamer Alienware", price:5600.00, rating:4.7, tag:"Novo", image:p5},
  {id:6, title:"Monitor Gamer Benq", price:7000.00, rating:4.1, tag:"Novo", image:p6},
]

function App() {
  return (
    <>
      <Navbar />
      <main className={styles.grid}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </main>
    </>
  )
}

export default App