import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
} from "lucide-react";
import { FALLBACK_IMAGE, products } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

function DetailAccordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-bold text-[#101828] sm:px-5 sm:py-4 sm:text-base"
      >
        <span>{title}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="border-t border-slate-100 px-4 py-4 sm:px-5">
          {children}
        </div>
      )}
    </div>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="mx-auto min-h-[55vh] max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101828]">Product not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The product you are looking for may have moved or been discontinued.
        </p>
        <Link
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          to="/shop"
        >
          Back to shop
        </Link>
      </main>
    );
  }

  return <ProductDetailsContent key={product.id} product={product} />;
}

function ProductDetailsContent({ product }) {
  const {
    addToCart,
    toggleWishlist,
    wishlist,
    addRecentlyViewed,
  } = useShop();
  const navigate = useNavigate();

  const bundleCandidates = useMemo(
    () => products.filter((item) => item.id !== product.id).slice(0, 2),
    [product.id]
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || ""
  );
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [added, setAdded] = useState(false);
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [bundleIds, setBundleIds] = useState(() =>
    bundleCandidates.map((b) => b.id)
  );

  useEffect(() => {
    addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const original = product.originalPrice || product.oldPrice || product.price;
  const discount =
    product.discount ??
    (original > product.price
      ? Math.round((1 - product.price / original) * 100)
      : 0);

  const related = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id
    )
    .slice(0, 4);

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    navigate("/checkout");
  };

  const checkPincode = (e) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeStatus({
        ok: false,
        text: "Please enter a valid 6-digit PIN code.",
      });
      return;
    }
    setPincodeStatus({
      ok: true,
      text: `Delivery available to ${clean} · Estimated arrival in 2–3 business days.`,
    });
  };

  const selectedBundleItems = [
    product,
    ...bundleCandidates.filter((item) => bundleIds.includes(item.id)),
  ];
  const bundleTotal = selectedBundleItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const addBundleToCart = () => {
    selectedBundleItems.forEach((item) => addToCart(item, 1));
    navigate("/cart");
  };

  const toggleBundleItem = (itemId) => {
    setBundleIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((idItem) => idItem !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <main className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm"
        >
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="capitalize hover:text-blue-600"
          >
            {product.category.replace("-", " ")}
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-[#101828]">
            {product.name}
          </span>
        </nav>

        {/* Main Product Section */}
        <div className="grid gap-7 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">
          {/* Left: Gallery + Zoom */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <div className="flex gap-2.5 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Show product image ${index + 1}`}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-slate-50 p-1.5 transition ${
                    selectedImage === image
                      ? "border-blue-600"
                      : "border-slate-100 hover:border-slate-300"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>

            <div
              className="relative grid min-h-[260px] flex-1 cursor-zoom-in place-items-center overflow-hidden rounded-2xl bg-slate-50 p-5 sm:min-h-[430px] sm:p-8"
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleImageMouseMove}
              onClick={() => setZoomActive((prev) => !prev)}
            >
              <img
                src={selectedImage || product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
                className={`max-h-[240px] w-full object-contain transition-transform duration-200 sm:max-h-[380px] ${
                  zoomActive ? "scale-150" : "scale-100"
                }`}
              />
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-600 shadow-xs">
                <ZoomIn size={13} />
                {zoomActive ? "Zoomed" : "Hover or tap to zoom"}
              </span>
            </div>
          </div>

          {/* Right: Info & Actions */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {product.brand}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Check size={15} />
                  {product.stock > 0
                    ? `In stock (${product.stock} left)`
                    : "Out of stock"}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl lg:text-4xl">
                {product.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {product.rating}
                </span>
                <a
                  href="#reviews"
                  className="text-xs font-medium text-slate-500 underline hover:text-blue-600 sm:text-sm"
                >
                  {product.reviews} verified reviews
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-slate-100 py-4">
                <span className="text-2xl font-extrabold text-[#101828] sm:text-3xl">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {original > product.price && (
                  <span className="text-base text-slate-400 line-through sm:text-lg">
                    ₹{original.toLocaleString("en-IN")}
                  </span>
                )}
                {discount > 0 && (
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 sm:text-sm">
                    Save {discount}%
                  </span>
                )}
                <p className="w-full text-xs text-slate-500">
                  Inclusive of all taxes · Free shipping above ₹999
                </p>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
                {product.description}
              </p>

              {/* Color Selector */}
              {product.colors?.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Finish:{" "}
                    <span className="font-semibold normal-case text-[#101828]">
                      {selectedColor}
                    </span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                          selectedColor === color.name
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-slate-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + CTA Buttons */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 sm:inline-flex sm:gap-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Quantity
                  </span>
                  <div className="flex items-center gap-1 rounded-lg bg-white p-0.5 ring-1 ring-slate-200">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((v) => Math.max(1, v - 1))}
                      className="grid h-9 w-9 place-items-center rounded-md text-slate-700 hover:bg-slate-100"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((v) => v + 1)}
                      className="grid h-9 w-9 place-items-center rounded-md text-slate-700 hover:bg-slate-100"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_1fr_auto]">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition ${
                      added
                        ? "bg-emerald-600"
                        : "bg-[#101828] hover:bg-blue-600"
                    }`}
                  >
                    {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                    {added ? "Added to cart" : "Add to cart"}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="min-h-[48px] w-full rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Buy now
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={
                      isWishlisted
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
                      isWishlisted
                        ? "border-rose-200 bg-rose-50 text-rose-600"
                        : "border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:text-rose-500"
                    }`}
                  >
                    <Heart
                      size={18}
                      fill={isWishlisted ? "currentColor" : "none"}
                    />
                    <span className="sm:hidden">
                      {isWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Delivery / Pincode Checker */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <MapPin size={15} className="text-blue-600" />
                  Check Delivery Availability
                </p>
                <form
                  onSubmit={checkPincode}
                  className="mt-2.5 flex gap-2"
                >
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit PIN code (e.g. 560001)"
                    className="min-h-[40px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-600"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] shrink-0 rounded-xl bg-[#101828] px-4 text-xs font-semibold text-white hover:bg-blue-600"
                  >
                    Check
                  </button>
                </form>
                {pincodeStatus && (
                  <p
                    className={`mt-2 text-xs font-medium ${
                      pincodeStatus.ok ? "text-emerald-700" : "text-rose-600"
                    }`}
                  >
                    {pincodeStatus.text}
                  </p>
                )}

                <div className="mt-4 grid gap-2.5 border-t border-slate-200/70 pt-3 text-xs text-slate-600 sm:grid-cols-3">
                  <p className="flex items-center gap-2">
                    <Truck size={16} className="shrink-0 text-blue-600" />
                    Free delivery ₹999+
                  </p>
                  <p className="flex items-center gap-2">
                    <RotateCcw size={16} className="shrink-0 text-blue-600" />
                    30-day returns
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck size={16} className="shrink-0 text-blue-600" />
                    1-year brand warranty
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications, Features, Overview & Reviews (Accordions) */}
        <section className="mt-7 space-y-3">
          <DetailAccordion title="Product Overview & Key Features" defaultOpen>
            <p className="text-sm leading-6 text-slate-600">
              {product.description}
            </p>
            {product.features?.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </DetailAccordion>

          <DetailAccordion title="Technical Specifications" defaultOpen>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {Object.entries(product.specifications || {}).map(
                    ([key, value]) => (
                      <tr key={key} className="bg-white odd:bg-slate-50/70">
                        <th className="w-2/5 px-4 py-3 font-semibold text-slate-700">
                          {key}
                        </th>
                        <td className="px-4 py-3 text-slate-600">{value}</td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </DetailAccordion>

          <div id="reviews">
            <DetailAccordion
              title={`Customer Reviews (${product.reviews})`}
              defaultOpen={false}
            >
              <div className="flex flex-wrap items-center gap-4">
                <div className="rounded-2xl bg-slate-50 px-5 py-3 text-center">
                  <p className="text-3xl font-extrabold text-[#101828]">
                    {product.rating}
                  </p>
                  <p className="text-xs text-slate-500">
                    out of 5 ({product.reviews} reviews)
                  </p>
                </div>
                <p className="flex-1 text-sm leading-6 text-slate-600">
                  Verified shoppers rate the {product.name} highly for build
                  quality, dependable battery and thermal performance, and value
                  for money.
                </p>
              </div>
            </DetailAccordion>
          </div>
        </section>

        {/* Frequently Bought Together */}
        {bundleCandidates.length > 0 && (
          <section className="mt-7 rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-7">
            <h2 className="text-lg font-bold text-[#101828] sm:text-xl">
              Frequently Bought Together
            </h2>
            <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl border border-blue-200 bg-blue-50/40 p-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain p-1.5"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-blue-600">
                      This item
                    </p>
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {product.name}
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {bundleCandidates.map((item) => {
                  const checked = bundleIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition ${
                        checked
                          ? "border-blue-300 bg-white"
                          : "border-slate-200 bg-slate-50 opacity-70"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleBundleItem(item.id)}
                        className="h-4 w-4 shrink-0 accent-blue-600"
                      />
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-14 w-14 shrink-0 rounded-xl bg-slate-50 object-contain p-1.5"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="text-xs font-bold text-slate-700">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 rounded-2xl bg-slate-50 p-4 lg:w-64">
                <p className="text-xs text-slate-500">
                  Bundle total ({selectedBundleItems.length} items)
                </p>
                <p className="text-xl font-extrabold text-[#101828]">
                  ₹{bundleTotal.toLocaleString("en-IN")}
                </p>
                <button
                  type="button"
                  onClick={addBundleToCart}
                  className="min-h-[42px] w-full rounded-xl bg-[#101828] px-4 text-xs font-semibold text-white transition hover:bg-blue-600"
                >
                  Add bundle to cart
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="py-10 sm:py-12">
            <h2 className="mb-5 text-xl font-bold text-[#101828] sm:text-2xl">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default ProductDetails;
