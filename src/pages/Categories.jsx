import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutGrid, Search } from "lucide-react";
import { categories, FALLBACK_IMAGE } from "../data/products";

function Categories() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return categories;
    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(normalized) ||
        category.description.toLowerCase().includes(normalized)
    );
  }, [query]);

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="bg-[#101828] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
            <LayoutGrid size={15} />
            <span>Browse Departments</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold sm:text-4xl">
            All Categories
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Explore curated electronics across every department.
          </p>

          <div className="mt-5 max-w-md">
            <label htmlFor="category-search" className="sr-only">
              Filter categories
            </label>
            <div className="flex items-center rounded-xl bg-white/10 px-3.5 ring-1 ring-white/15 focus-within:bg-white focus-within:text-slate-900">
              <Search size={18} className="shrink-0 opacity-70" />
              <input
                id="category-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a category..."
                className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-slate-300 focus:placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        {filtered.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filtered.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${encodeURIComponent(category.slug)}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-3.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-semibold text-[#101828] transition group-hover:text-blue-600 sm:text-base">
                      {category.name}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {category.description}
                    </p>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition group-hover:bg-blue-50 group-hover:text-blue-600">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              No categories match “{query}”.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Show all categories
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Categories;
