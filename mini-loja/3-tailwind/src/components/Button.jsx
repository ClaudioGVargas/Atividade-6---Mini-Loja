export default function Button({ children, onClick, variant = "solid" }) {
  const base =
    "px-3 py-1 rounded text-sm w-full text-center transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500";

  const styles = {
    solid: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
    ghost: "text-blue-600 hover:bg-blue-50",
  };

  return (
    <button className={`${base} ${styles[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
}
