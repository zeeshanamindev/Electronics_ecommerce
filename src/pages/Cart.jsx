import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bookmark,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { FALLBACK_IMAGE } from "../data/products";

const VALID_COUPONS = {
  ELECTRO10: { type: "percent", value: 10, label: "10% off order" },
  SAVE500: { type: "flat", value: 500, label: "₹500 instant discount" },
};

function Cart() {
  const {
    cart,
    savedForLater,
    cartTotal,
    cartOriginalTotal,
    setQuantity,
    removeFromCart,
    saveForLater,
    moveToCartFromSaved,
    removeSavedItem,
  } = useShop();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponError, setCouponError] = useState("");
  const navigate = useNavigate();

  const shipping = cartTotal >= 999 || cartTotal === 0 ? 0 : 99;
  const productSavings = Math.max(0, cartOriginalTotal - cartTotal);

  const couponRule = appliedCoupon ? VALID_COUPONS[appliedCoupon] : null;
  const couponDiscount = couponRule
    ? couponRule.type === "percent"
      ? Math.round((cartTotal * couponRule.value) / 100)
      : Math.min(couponRule.value, cartTotal)
    : 0;

  const finalTotal = Math.max(0, cartTotal - couponDiscount + shipping);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (VALID_COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError("");
      setCouponInput("");
    } else {
      setCouponError("Invalid code. Try ELECTRO10 or SAVE500.");
    }
  };

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Your Shopping Bag
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-[#101828] sm:text-3xl">
              Shopping Cart
            </h1>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold text-blue-600 hover:underline sm:text-sm"
          >
            Continue shopping →
          </Link>
        </div>

        {!cart.length ? (
          <div className="mt-7 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <ShoppingBag className="mx-auto text-slate-300" size={44} />
            <p className="mt-4 text-lg font-bold text-[#101828]">
              Your cart is empty
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Explore our latest smartphones, laptops, and audio gear.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_360px]">
            {/* Cart Items */}
            <section className="space-y-3">
              {cart.map((item) => {
                const key = item.cartKey || item.id;
                return (
                  <article
                    key={key}
                    className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4"
                  >
                    <div className="flex gap-3.5 sm:gap-4">
                      <Link
                        to={`/product/${item.id}`}
                        className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-slate-50 p-2 sm:h-24 sm:w-24"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="max-h-full max-w-full object-contain"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                              {item.brand || item.category}
                            </p>
                            <Link
                              to={`/product/${item.id}`}
                              className="line-clamp-2 text-sm font-bold text-[#101828] hover:text-blue-600 sm:text-base"
                            >
                              {item.name}
                            </Link>
                            {item.selectedColor && (
                              <p className="mt-0.5 text-xs text-slate-500">
                                Finish: {item.selectedColor}
                              </p>
                            )}
                          </div>

                          <p className="shrink-0 text-sm font-bold text-[#101828] sm:text-base">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </p>
                        </div>

                        <p className="mt-1 text-xs text-slate-500">
                          ₹{item.price.toLocaleString("en-IN")} each
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                          <div className="flex items-center rounded-xl border border-slate-200">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(key, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="grid h-8 w-8 place-items-center text-slate-600 hover:text-slate-900"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold sm:text-sm">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(key, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="grid h-8 w-8 place-items-center text-slate-600 hover:text-slate-900"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => saveForLater(item)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-600"
                            >
                              <Bookmark size={14} />
                              Save for later
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(key)}
                              aria-label={`Remove ${item.name}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700"
                            >
                              <Trash2 size={14} />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* Summary & Coupon Sidebar */}
            <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-lg font-bold text-[#101828]">Order Summary</h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label
                  htmlFor="coupon-code"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  <Tag size={13} className="text-blue-600" />
                  Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-code"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try ELECTRO10 or SAVE500"
                    className="min-h-[40px] flex-1 rounded-xl border border-slate-200 px-3 text-xs uppercase outline-none focus:border-blue-600 sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] shrink-0 rounded-xl bg-[#101828] px-3.5 text-xs font-semibold text-white hover:bg-blue-600"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-xs text-rose-600">{couponError}</p>
                )}
                {appliedCoupon && (
                  <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                    <span>
                      {appliedCoupon}: {VALID_COUPONS[appliedCoupon].label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedCoupon("")}
                      className="underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-2.5 border-t border-slate-100 pt-4 text-sm">
                <p className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </p>
                {productSavings > 0 && (
                  <p className="flex justify-between text-emerald-700">
                    <span>Product savings</span>
                    <span>-₹{productSavings.toLocaleString("en-IN")}</span>
                  </p>
                )}
                {couponDiscount > 0 && (
                  <p className="flex justify-between text-emerald-700">
                    <span>Coupon discount ({appliedCoupon})</span>
                    <span>-₹{couponDiscount.toLocaleString("en-IN")}</span>
                  </p>
                )}
                <p className="flex justify-between text-slate-600">
                  <span>Delivery</span>
                  <span>{shipping ? `₹${shipping}` : "Free"}</span>
                </p>
                <div className="border-t border-slate-100 pt-3">
                  <p className="flex justify-between text-base font-bold text-[#101828]">
                    <span>Total</span>
                    <span>₹{finalTotal.toLocaleString("en-IN")}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate("/checkout", {
                    state: { couponCode: appliedCoupon, couponDiscount },
                  })
                }
                className="min-h-[48px] w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Proceed to checkout
              </button>

              <Link
                to="/shop"
                className="block w-full text-center text-xs font-semibold text-slate-600 hover:text-blue-600"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}

        {/* Saved for Later */}
        {savedForLater.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold text-[#101828] sm:text-xl">
              Saved for Later ({savedForLater.length})
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {savedForLater.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-16 w-16 shrink-0 rounded-xl bg-slate-50 object-contain p-1.5"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#101828]">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                    <div className="mt-2 flex gap-3">
                      <button
                        type="button"
                        onClick={() => moveToCartFromSaved(item)}
                        className="text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Move to cart
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSavedItem(item.id)}
                        className="text-xs font-semibold text-slate-400 hover:text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default Cart;
