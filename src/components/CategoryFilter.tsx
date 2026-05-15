"use client";

interface CategoryFilterProps {
  categories: string[];
  currentCategory: string;
  onCategorySelect: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  currentCategory,
  onCategorySelect,
}: CategoryFilterProps) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 mb-4">
        Categories
      </h2>
      <ul className="space-y-2 text-sm">
        <li>
          <button
            onClick={() => onCategorySelect("All")}
            className={`w-full text-left transition-colors ${
              currentCategory === "All"
                ? "font-bold text-black dark:text-white"
                : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
            }`}
          >
            All Posts
          </button>
        </li>
        {categories.map((category) => (
          <li key={category}>
            <button
              onClick={() => onCategorySelect(category)}
              className={`w-full text-left transition-colors ${
                currentCategory === category
                  ? "font-bold text-black dark:text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
