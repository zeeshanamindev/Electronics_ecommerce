import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Eye, Heart, ShoppingCart, Star } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { FALLBACK_IMAGE } from "../data/products";

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useShop();
  const [added, setAdded] = useState(false);

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const original = product.originalPrice || product.oldPrice || product.price;
  const discountPercent =
    product.discount ??
    (original > product.price
      ? Math.round(((original - product.price) / original) * 100)
      : 0);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const badgeTone =
    product.badge === "Sale"
      ? "bg-rose-600 text-white"
      : product.badge === "New"
        ? "bg-cyan-600 text-white"
        : "bg-[#101828] text-white";

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div>
        <div className="relative aspect-square w-full overflow-hidden bg-slate-50">
          <Link
            to={`/product/${product.id}`}
            className="flex h-full w-full items-center justify-center p-3 sm:p-5"
            aria-label={`View ${product.name}`}
          >
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </Link>

          {product.badge && (
            <span
              className={`absolute left-2 top-2 max-w-[calc(100%-3.5rem)] truncate rounded-full px-2 py-0.5 text-[10px] font-semibold sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs ${badgeTone}`}
            >
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            aria-pressed={isWishlisted}
            className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/95 shadow-xs transition sm:right-3 sm:top-3 sm:h-9 sm:w-9 ${
              isWishlisted
                ? "text-rose-600"
                : "text-slate-600 hover:text-rose-500"
            }`}
          >
            <Heart
              size={16}
              className="sm:h-[18px] sm:w-[18px]"
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-2.5 right-2.5 hidden h-9 w-9 place-items-center rounded-full bg-white/95 text-slate-700 shadow-sm transition hover:bg-blue-600 hover:text-white sm:grid sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Eye size={17} />
          </button>
        </div>

        <div className="px-2.5 pt-2.5 sm:px-4 sm:pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:text-xs">
              {product.brand || product.category}
            </p>
            <button
              type="button"
              onClick={() => openQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="text-[11px] font-medium text-slate-400 hover:text-blue-600 sm:hidden"
            >
              Quick view
            </button>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="mt-1 line-clamp-2 min-h-[2.25rem] text-xs font-semibold leading-snug text-[#101828] transition hover:text-blue-600 sm:min-h-[2.75rem] sm:text-sm lg:text-base">
              {product.name}
            </h3>
          </Link>

          <div className="mt-1.5 flex items-center gap-1">
            <Star size={13} className="shrink-0 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-slate-700 sm:text-sm">
              {product.rating}
            </span>
            <span className="text-[11px] text-slate-400 sm:text-xs">
              ({product.reviews})
            </span>
          </div>
        </div>
      </div>

      <div className="p-2.5 pt-2 sm:p-4 sm:pt-3">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="text-sm font-bold text-[#101828] sm:text-lg">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {original > product.price && (
            <span className="text-[11px] text-slate-400 line-through sm:text-xs">
              ₹{original.toLocaleString("en-IN")}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 sm:text-[11px]">
              {discountPercent}% off
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={product.stock === 0}
          className={`mt-2.5 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold text-white transition sm:mt-3 sm:min-h-[42px] sm:gap-2 sm:text-sm ${
            product.stock === 0
              ? "cursor-not-allowed bg-slate-300 text-slate-600"
              : added
                ? "bg-emerald-600"
                : "bg-[#101828] hover:bg-blue-600"
          }`}
        >
          {added ? <Check size={15} /> : <ShoppingCart size={15} />}
          <span>
            {product.stock === 0
              ? "Out of stock"
              : added
                ? "Added to cart"
                : "Add to cart"}
          </span>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
