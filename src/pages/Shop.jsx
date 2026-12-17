import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import {
  categories,
  normalizeCategorySlug,
  products,
} from "../data/products";
import ProductCard from "../components/ProductCard";

const allBrands = Array.from(new Set(products.map((p) => p.brand))).sort();

function Shop() {
  const [params, setParams] = useSearchParams();
  const [maxPrice, setMaxPrice] = useState(200000);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [limit, setLimit] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const rawCategory = params.get("category") || "";
  const category = normalizeCategorySlug(rawCategory);
  const selectedBrand = params.get("brand") || "";
  const search = params.get("search") || "";
  const dealsOnly = params.get("deals") === "true";
  const sort = params.get("sort") || "popular";

  const updateParam = (key, value) => {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      return next;
    });
    setLimit(12);
  };

  const clearAllFilters = () => {
    setMaxPrice(200000);
    setMinRating(0);
    setInStockOnly(false);
    setParams({});
    setLimit(12);
  };

  const filtered = useMemo(() => {
    const list = products.filter((product) => {
      const matchCat = !category || product.category === category;
      const matchBrand =
        !selectedBrand ||
        product.brand.toLowerCase() === selectedBrand.toLowerCase();
      const matchSearch =
        !search ||
        `${product.name} ${product.brand} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(search.toLowerCase());
      const matchDeals = !dealsOnly || product.discount >= 15;
      const matchPrice = product.price <= maxPrice;
      const matchRating = product.rating >= minRating;
      const matchStock = !inStockOnly || product.stock > 0;

      return (
        matchCat &&
        matchBrand &&
        matchSearch &&
        matchDeals &&
        matchPrice &&
        matchRating &&
        matchStock
      );
    });

    if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "newest")
      return [...list].sort(
        (a, b) => Number(b.newArrival) - Number(a.newArrival) || b.id - a.id
      );
    return [...list].sort(
      (a, b) => b.rating * b.reviews - a.rating * a.reviews
    );
  }, [
    category,
    selectedBrand,
    search,
    dealsOnly,
    maxPrice,
    minRating,
    inStockOnly,
    sort,
  ]);

  const activeCategoryName = categories.find(
    (item) => item.slug === category
  )?.name;

  const activeFilterCount =
    (category ? 1 : 0) +
    (selectedBrand ? 1 : 0) +
    (dealsOnly ? 1 : 0) +
    (maxPrice < 200000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const filterPanelContent = (
    <div className="space-y-5">
      <div>
        <label
          htmlFor="filter-category"
          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          Category
        </label>
        <select
          id="filter-category"
          value={category}
          onChange={(e) => updateParam("category", e.target.value)}
          className="mt-2 min-h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-blue-600"
        >
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Brand
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => updateParam("brand", "")}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              !selectedBrand
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All
          </button>
          {allBrands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() =>
                updateParam("brand", selectedBrand === brand ? "" : brand)
              }
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                selectedBrand === brand
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="price-filter"
          className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          <span>Max Price</span>
          <span className="font-semibold normal-case text-[#101828]">
            ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </label>
        <input
          id="price-filter"
          type="range"
          min="5000"
          max="200000"
          step="5000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-blue-600"
        />
      </div>

      <div>
        <label
          htmlFor="rating-filter"
          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          Minimum Rating
        </label>
        <select
          id="rating-filter"
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="mt-2 min-h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-blue-600"
        >
          <option value="0">Any rating</option>
          <option value="4.5">4.5 ★ &amp; up</option>
          <option value="4.8">4.8 ★ &amp; up</option>
        </select>
      </div>

      <div className="space-y-2.5 border-t border-slate-100 pt-4">
        <label className="flex cursor-pointer items-center justify-between text-sm font-medium text-slate-700">
          <span>Special Deals (15%+ off)</span>
          <input
            type="checkbox"
            checked={dealsOnly}
            onChange={(e) =>
              updateParam("deals", e.target.checked ? "true" : "")
            }
            className="h-4 w-4 rounded accent-blue-600"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between text-sm font-medium text-slate-700">
          <span>In Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-blue-600"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="min-h-[40px] w-full rounded-xl border border-slate-200 text-xs font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-50"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="bg-[#101828] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
            ElectroMart Catalog
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-4xl">
            {activeCategoryName
              ? activeCategoryName
              : search
                ? `Search: “${search}”`
                : dealsOnly
                  ? "Flash Deals & Offers"
                  : selectedBrand
                    ? `${selectedBrand} Collection`
                    : "All Electronics"}
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Compare specifications, filter by brand or price, and shop with
            confidence.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[260px_1fr] lg:px-8">
        {/* Desktop Sidebar */}
        <aside className="hidden h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-36 lg:block">
          <h2 className="mb-5 flex items-center gap-2 text-base font-bold text-[#101828]">
            <SlidersHorizontal size={18} className="text-blue-600" />
            Filters
          </h2>
          {filterPanelContent}
        </aside>

        <section className="min-w-0">
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 sm:mb-5 sm:p-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-600 lg:hidden"
              >
                <SlidersHorizontal size={15} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="grid h-4 min-w-4 place-items-center rounded-full bg-blue-600 px-1 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {filtered.length}{" "}
                {filtered.length === 1 ? "product" : "products"}
              </p>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
              <span className="hidden sm:inline">Sort by</span>
              <select
                value={sort}
                onChange={(e) => updateParam("sort", e.target.value)}
                aria-label="Sort products"
                className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none focus:border-blue-600 sm:text-sm"
              >
                <option value="popular">Popular</option>
                <option value="newest">Newest</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </label>
          </div>

          {/* Mobile / Tablet Collapsible Filter Drawer */}
          {mobileFiltersOpen && (
            <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="flex items-center gap-2 text-sm font-bold text-[#101828]">
                  <SlidersHorizontal size={16} className="text-blue-600" />
                  Filter Products
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>
              {filterPanelContent}
            </div>
          )}

          {/* Active Search Chip */}
          {search && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Search: “{search}”
                <button
                  type="button"
                  onClick={() => updateParam("search", "")}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              </span>
            </div>
          )}

          {/* Product Grid: 2 columns on mobile, 3 columns on desktop */}
          {filtered.length ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {filtered.slice(0, limit).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-base font-semibold text-[#101828]">
                No products match your current filters
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing filters or broadening your search query.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Reset all filters
              </button>
            </div>
          )}

          {filtered.length > limit && (
            <button
              type="button"
              onClick={() => setLimit((count) => count + 9)}
              className="mx-auto mt-8 block min-h-[44px] rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
            >
              Load more products ({filtered.length - limit} remaining)
            </button>
          )}
        </section>
      </div>
    </main>
  );
}

export default Shop;
