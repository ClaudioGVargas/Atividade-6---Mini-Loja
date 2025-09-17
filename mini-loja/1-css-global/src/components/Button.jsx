import React from "react";

export default function Button({ children, variant="solid", disabled=false, onClick, ariaLabel }){
  const base = "btn";
  const style = {
    solid: { background:"var(--primary)", color:"#fff", border:"1px solid transparent" },
    outline: { background:"transparent", color:"var(--primary)", border:"1px solid var(--primary)" },
    ghost: { background:"transparent", color:"var(--primary)", border:"1px solid transparent" }
  }[variant];

  return (
    <button
      className={base}
      style={style}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
