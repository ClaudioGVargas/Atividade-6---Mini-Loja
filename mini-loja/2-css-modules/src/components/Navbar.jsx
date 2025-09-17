import { useEffect, useState } from "react"
import styles from "./Navbar.module.css"

function Navbar() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark")
  const [cartCount] = useState(3)

  useEffect(() => {
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.setAttribute("data-theme", "light")
      localStorage.setItem("theme", "light")
    }
  }, [dark])

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Mini Loja - 2 CSS Modules</div>
      <div className={styles.actions}>
        <button
          aria-label="Alternar tema"
          onClick={() => setDark((d) => !d)}
          className={styles.toggle}
        >
          {dark ? "🌙" : "☀️"}
        </button>
        <div className={styles.cart} aria-label="Carrinho">
          🛒
          <span className={styles.badge}>{cartCount}</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar