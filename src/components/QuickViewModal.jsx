import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  X,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { FALLBACK_IMAGE } from "../data/products";

function QuickViewContent({
  product,
  closeQuickView,
  addToCart,
  toggleWishlist,
  wishlist,
}) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeQuickView]);

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const original = product.originalPrice || product.oldPrice || product.price;
  const discount =
    product.discount ??
    (original > product.price
      ? Math.round(((original - product.price) / original) * 100)
      : 0);

  const handleAdd = () => {
    addToCart(product, quantity, selectedColor);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-[#101828]/60 backdrop-blur-xs"
        onClick={closeQuickView}
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
        >
          <X size={18} />
        </button>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-slate-50 p-5">
              <img
                src={selectedImage || product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="max-h-64 w-full object-contain"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 flex gap-2">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`h-14 w-14 overflow-hidden rounded-xl border-2 bg-slate-50 p-1 transition ${
                      selectedImage === img
                        ? "border-blue-600"
                        : "border-slate-100 hover:border-slate-300"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {product.brand} · {product.category}
              </p>
              <h2 className="mt-1.5 pr-8 text-xl font-bold text-[#101828] sm:text-2xl">
                {product.name}
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm">
                <Star size={15} className="fill-amber-400 text-amber-400" />
                <span className="font-semibold text-slate-800">
                  {product.rating}
                </span>
                <span className="text-slate-400">
                  ({product.reviews} reviews)
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                <span className="text-2xl font-bold text-[#101828]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {original > product.price && (
                  <span className="text-sm text-slate-400 line-through">
                    ₹{original.toLocaleString("en-IN")}
                  </span>
                )}
                {discount > 0 && (
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    Save {discount}%
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {product.description}
              </p>

              {product.colors?.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-slate-700">
                    Color:{" "}
                    <span className="font-normal text-slate-500">
                      {selectedColor}
                    </span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        aria-label={`Select color ${color.name}`}
                        className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition ${
                          selectedColor === color.name
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-slate-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-xl border border-slate-200">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="grid h-11 w-10 place-items-center text-slate-600 hover:text-slate-900"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="grid h-11 w-10 place-items-center text-slate-600 hover:text-slate-900"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition ${
                    added
                      ? "bg-emerald-600"
                      : "bg-[#101828] hover:bg-blue-600"
                  }`}
                >
                  {added ? <Check size={17} /> : <ShoppingCart size={17} />}
                  {added ? "Added to cart" : "Add to cart"}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition ${
                    isWishlisted
                      ? "border-rose-200 bg-rose-50 text-rose-600"
                      : "border-slate-200 text-slate-600 hover:border-rose-200 hover:text-rose-500"
                  }`}
                >
                  <Heart
                    size={18}
                    fill={isWishlisted ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <Link
                to={`/product/${product.id}`}
                onClick={closeQuickView}
                className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                View full product details
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    wishlist,
  } = useShop();

  if (!quickViewProduct) return null;

  return (
    <QuickViewContent
      key={quickViewProduct.id}
      product={quickViewProduct}
      closeQuickView={closeQuickView}
      addToCart={addToCart}
      toggleWishlist={toggleWishlist}
      wishlist={wishlist}
    />
  );
}

export default QuickViewModal;
