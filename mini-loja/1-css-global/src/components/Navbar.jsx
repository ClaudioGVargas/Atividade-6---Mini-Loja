import React, {useEffect, useState} from "react";
import "./../styles/global.css";

export default function Navbar({cartCount=0}){
  const [dark, setDark] = useState(localStorage.getItem("mini-loja-theme")==="dark");

  useEffect(()=>{
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("mini-loja-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="navbar" role="banner" style={{height:64, position:"fixed", top:0, left:0, right:0}}>
      <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div className="logo" style={{fontWeight:700}}>Mini Loja - CSS Global</div>
        <div className="actions" style={{display:"flex",alignItems:"center",gap:12}}>
          <button aria-label="Alternar tema" onClick={()=>setDark(d=>!d)} title="Alternar tema" >
            {dark ? "🌙" : "☀️"}
          </button>
          <div className="cart" aria-label={`Carrinho com ${cartCount} itens`} style={{position:"relative"}}>
            🛒
            <span className="badge" style={{
              position:"absolute", top:-6, right:-6, background:"red", color:"#fff", borderRadius:999, padding:"2px 6px", fontSize:12
            }}>{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}