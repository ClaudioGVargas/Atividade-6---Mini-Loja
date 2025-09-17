import React from "react";

export default function Skeleton({height=200, show=true}){
  if(!show) return null;
  const s = {
    width: "100%",
    height: `${height}px`,
    borderRadius: "8px",
    background: "linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)",
    backgroundSize: "200% 100%",
    animation: "pulse 1.2s linear infinite"
  };
  return <div style={s} aria-hidden="true"></div>;
}