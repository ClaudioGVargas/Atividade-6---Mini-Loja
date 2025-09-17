export default function Navbar({ cartCount = 0, toggleTheme, dark }) {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white dark:bg-gray-900 shadow z-50 flex items-center justify-between px-4">
      <h1 className="font-bold text-lg text-gray-900 dark:text-white">
        Mini Loja - 3 Tailwind
      </h1>
      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 text-sm"
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
        <div className="relative">
          <span className="material-icons text-gray-700 dark:text-gray-200">
            shopping_cart
          </span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}

