import React from "react";
import Button from "./Button";

export default function ProductCard({product, onAdd, loading=false}){
  return (
    <article className="card" tabIndex={0} aria-labelledby={`title-${product.id}`}>
      {loading ? (
        <div style={{minHeight:0}}>
          <div className="card-img" style={{height:200}} aria-hidden="true"></div>
          <div style={{height:16, width:"70%", background:"#e5e7eb", borderRadius:6, marginTop:8}}></div>
          <div style={{height:14, width:"40%", background:"#e5e7eb", borderRadius:6, marginTop:6}}></div>
        </div>
      ) : (
        <>
          <img className="card-img" src={product.image} alt={product.title} loading="lazy" />
          <h3 id={`title-${product.id}`} className="card-title">{product.title}</h3>
          <div className="row">
            <div>
              <div className="price">R$ {product.price.toFixed(2)}</div>
              <div className="muted" style={{color:"var(--muted)", fontSize:12}}>★ {product.rating}</div>
            </div>
            {product.tag && <div className="tag" aria-hidden="true">{product.tag}</div>}
          </div>
          <div style={{marginTop:"auto"}}>
            <Button variant="solid" ariaLabel={`Adicionar ${product.title} ao carrinho`} onClick={()=>onAdd(product)}>Adicionar</Button>
          </div>
        </>
      )}
    </article>
  );
}