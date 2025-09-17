import Button from "./Button";

export default function ProductCard({ product, onAdd }) {
  return (
    <div
      className="
        bg-white dark:bg-gray-800
        rounded-xl shadow
        p-4 flex flex-col gap-2
        w-full max-w-[10rem]
        transition-transform duration-200 hover:scale-[1.03] hover:shadow-lg
        focus-within:ring-2 focus-within:ring-blue-500
      "
      tabIndex={0}
    >
      <div className="w-full aspect-square bg-gray-100 dark:bg-gray-700 rounded-md overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      <h3
        className="font-medium text-gray-900 dark:text-gray-100 text-sm line-clamp-2"
        title={product.title}
      >
        {product.title}
      </h3>

      <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
        {product.price}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-yellow-400 text-xs">
          {"★".repeat(product.rating)}
        </span>
        {product.tag && (
          <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
            {product.tag}
          </span>
        )}
      </div>

      <Button variant="solid" onClick={onAdd}>
        Adicionar
      </Button>
    </div>
  );
}
