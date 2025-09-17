import styles from "./ProductCard.module.css"
import Button from "./Button"
import Skeleton from "./Skeleton"
import { useState, useEffect } from "react"

function ProductCard({ product }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <Skeleton />

  return (
    <div className={styles.card} tabIndex="0">
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className={styles.tag}>{product.tag}</span>
      </div>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>{product.price}</p>
      <p className={styles.rating}>{"★".repeat(product.rating)}</p>
      <Button variant="solid">Adicionar</Button>
    </div>
  )
}

export default ProductCard