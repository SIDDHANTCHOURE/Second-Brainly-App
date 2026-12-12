import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 border
      border-gray-300 rounded-lg px-4 py-2
      bg-white w-full sm:w-75
      focus-within:border-purple-500">

      <Search size={20} className="text-gray-500" />

      <input
        ref={inputRef}
        type="text"
        placeholder="Search your brain..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 min-w-0 outline-none
          bg-transparent text-sm"
      />

      {search ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setSearch("")}
        >
          <X size={18} />
        </button>
      ) : (
        <span className="text-xs text-gray-500
          bg-gray-100 rounded px-2 py-1">
          Ctrl K
        </span>
      )}
    </div>
  );
}