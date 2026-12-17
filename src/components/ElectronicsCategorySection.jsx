import React, { useMemo, useState } from "react";

export const categories = [
  {
    id: 0,
    name: "All Electronics",
    slug: "electronics",
    count: 13,
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: 1,
    name: "Smartphones",
    slug: "smartphones",
    count: 120,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
  },
  {
    id: 2,
    name: "Laptops",
    slug: "laptops",
    count: 85,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    id: 3,
    name: "Headphones",
    slug: "headphones",
    count: 65,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 4,
    name: "Smartwatches",
    slug: "smartwatches",
    count: 45,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 5,
    name: "Cameras",
    slug: "cameras",
    count: 35,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
  },
  {
    id: 6,
    name: "Accessories",
    slug: "accessories",
    count: 90,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
  },
  {
    id: 7,
    name: "Tablets",
    slug: "tablets",
    count: 28,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: 8,
    name: "Speakers",
    slug: "speakers",
    count: 34,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: 9,
    name: "Gaming",
    slug: "gaming",
    count: 42,
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: 10,
    name: "Televisions",
    slug: "televisions",
    count: 19,
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&auto=format&fit=crop&q=80",
  },
];

export const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "headphones",
    price: 2499,
    oldPrice: 3999,
    rating: 4.8,
    reviews: 120,
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Modern Smart Watch",
    category: "smartwatches",
    price: 3299,
    oldPrice: 4999,
    rating: 4.6,
    reviews: 85,
    badge: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Professional Digital Camera",
    category: "cameras",
    price: 45999,
    oldPrice: 52999,
    rating: 4.9,
    reviews: 60,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    id: 4,
    name: "Premium Laptop",
    category: "laptops",
    price: 62999,
    oldPrice: 74999,
    rating: 4.7,
    reviews: 95,
    badge: "Sale",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    id: 5,
    name: "Latest Smartphone",
    category: "smartphones",
    price: 28999,
    oldPrice: 32999,
    rating: 4.5,
    reviews: 150,
    badge: "Trending",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    id: 6,
    name: "Bluetooth Earbuds",
    category: "headphones",
    price: 1799,
    oldPrice: 2499,
    rating: 4.4,
    reviews: 75,
    badge: "Hot Deal",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
  },
  {
    id: 7,
    name: "Wireless Headset",
    category: "headphones",
    price: 2999,
    oldPrice: 3999,
    rating: 4.6,
    reviews: 90,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
  },
  {
    id: 8,
    name: "Smart Watch Series",
    category: "smartwatches",
    price: 3999,
    oldPrice: 5499,
    rating: 4.8,
    reviews: 110,
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",
  },
  {
    id: 9,
    name: "Everyday Android Tablet",
    category: "tablets",
    price: 18999,
    oldPrice: 22999,
    rating: 4.6,
    reviews: 48,
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700",
  },
  {
    id: 10,
    name: "Portable Bluetooth Speaker",
    category: "speakers",
    price: 3499,
    oldPrice: 4999,
    rating: 4.7,
    reviews: 72,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
  },
  {
    id: 11,
    name: "Wireless Gaming Controller",
    category: "gaming",
    price: 4999,
    oldPrice: 6499,
    rating: 4.5,
    reviews: 39,
    badge: "Top Rated",
    image:
      "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=700",
  },
  {
    id: 12,
    name: "Ultra HD Smart Television",
    category: "televisions",
    price: 42999,
    oldPrice: 49999,
    rating: 4.8,
    reviews: 56,
    badge: "Featured",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700",
  },
  {
    id: 13,
    name: "Everyday Tech Accessory Kit",
    category: "accessories",
    price: 1299,
    oldPrice: 1799,
    rating: 4.4,
    reviews: 31,
    badge: "Value Pick",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700",
  },
];

function CategoryCard({ category, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      className="group flex w-24 shrink-0 flex-col items-center text-center focus:outline-none sm:w-28"
    >
      <div
        className={`relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-yellow-200 via-yellow-300 to-rose-500 p-1.5 shadow-sm transition-all duration-200 sm:h-28 sm:w-28 ${
          isSelected
            ? "scale-[1.03] ring-2 ring-rose-600 ring-offset-2"
            : "group-hover:-translate-y-0.5 group-hover:shadow-md"
        }`}
      >
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white/90">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>

      <span
        className={`mt-2 line-clamp-2 text-xs font-medium leading-tight sm:text-[13px] ${
          isSelected ? "font-semibold text-rose-600" : "text-slate-800"
        }`}
      >
        {category.name}
      </span>
    </button>
  );
}

function ProductCard({ product }) {
  const discountPercent = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-xl bg-slate-100">
          {product.badge && (
            <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-medium text-white">
              {product.badge}
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
          {product.category}
        </p>
        <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold text-slate-900 sm:text-base">
          {product.name}
        </h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600">
          <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-800">
            ★ {product.rating}
          </span>
          <span>({product.reviews} reviews)</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.oldPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          {discountPercent > 0 && (
            <span className="text-[11px] font-semibold text-emerald-600">
              {discountPercent}% off
            </span>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function ElectronicsCategorySection() {
  const [selectedSlug, setSelectedSlug] = useState("electronics");

  const activeCategory = useMemo(
    () => categories.find((c) => c.slug === selectedSlug) || categories[0],
    [selectedSlug]
  );

  // 2-row horizontal strip ke liye categories ko 2 rows mein split karna
  const { row1, row2 } = useMemo(() => {
    const mid = Math.ceil(categories.length / 2);
    return {
      row1: categories.slice(0, mid),
      row2: categories.slice(mid),
    };
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedSlug === "electronics") {
      return products;
    }
    return products.filter((item) => item.category === selectedSlug);
  }, [selectedSlug]);

  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Row Horizontal Category Strip (Image style) */}
        <div className="overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max flex-col gap-4">
            <div className="flex items-start gap-4 sm:gap-5">
              {row1.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  isSelected={category.slug === selectedSlug}
                  onSelect={(cat) => setSelectedSlug(cat.slug)}
                />
              ))}
            </div>

            <div className="flex items-start gap-4 sm:gap-5">
              {row2.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  isSelected={category.slug === selectedSlug}
                  onSelect={(cat) => setSelectedSlug(cat.slug)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Filtered Related Products Section */}
        <div className="mt-8 border-t border-slate-200 pt-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {activeCategory.name}
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">
                Showing {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>
            </div>

            {selectedSlug !== "electronics" && (
              <button
                type="button"
                onClick={() => setSelectedSlug("electronics")}
                className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
              >
                Show All Electronics
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                Is category mein abhi koi product available nahi hai.
              </p>
              <button
                type="button"
                onClick={() => setSelectedSlug("electronics")}
                className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}