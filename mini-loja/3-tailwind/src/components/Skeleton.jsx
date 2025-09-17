export default function Skeleton() {
  return (
    <div
      className="
        bg-white dark:bg-gray-800
        rounded-xl shadow
        p-4 flex flex-col gap-2
        w-full max-w-[10rem] mx-auto
      "
      aria-hidden="true"
    >
      <div
        className="w-full aspect-square rounded-md bg-gray-200 dark:bg-gray-700 animate-pulse"
        style={{ minHeight: 80 }}
      />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/5 animate-pulse" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3 animate-pulse" />
    </div>
  );
}
