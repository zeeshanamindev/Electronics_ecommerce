import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Landmark,
  ShieldCheck,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { useShop } from "../context/ShopContext";

const paymentMethods = [
  {
    id: "upi",
    title: "UPI (GPay, PhonePe, Paytm)",
    subtitle: "Instant QR or UPI ID approval",
    icon: Smartphone,
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    subtitle: "Visa, Mastercard, RuPay",
    icon: CreditCard,
  },
  {
    id: "netbanking",
    title: "Net Banking",
    subtitle: "All major Indian banks supported",
    icon: Landmark,
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    subtitle: "Pay by cash or UPI upon delivery",
    icon: Wallet,
  },
];

function Checkout() {
  const { cart, cartTotal, clearCart, addOrder, user } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  const couponDiscount = location.state?.couponDiscount || 0;
  const couponCode = location.state?.couponCode || "";

  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryType, setDeliveryType] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [errors, setErrors] = useState({});

  const standardShipping = cartTotal >= 999 || cartTotal === 0 ? 0 : 99;
  const shipping = deliveryType === "express" ? 199 : standardShipping;
  const grandTotal = Math.max(0, cartTotal - couponDiscount + shipping);

  if (!cart.length) {
    return (
      <main className="min-h-[55vh] bg-slate-50 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101828]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Add items to your cart before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Browse products
        </Link>
      </main>
    );
  }

  const validate = () => {
    const nextErrors = {};
    if (fullName.trim().length < 2)
      nextErrors.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(phone.replace(/\D/g, "")))
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    if (address.trim().length < 5)
      nextErrors.address = "Enter your house/street address.";
    if (!city.trim()) nextErrors.city = "Enter your city.";
    if (!stateName.trim()) nextErrors.stateName = "Enter your state.";
    if (!/^\d{6}$/.test(pincode.trim()))
      nextErrors.pincode = "Enter a valid 6-digit PIN code.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    addOrder({
      id: `EM-${Date.now().toString().slice(-6)}`,
      items: cart,
      subtotal: cartTotal,
      discount: couponDiscount,
      couponCode,
      shipping,
      total: grandTotal,
      deliveryType,
      paymentMethod:
        paymentMethods.find((m) => m.id === paymentMethod)?.title ||
        paymentMethod,
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: `${address.trim()}, ${city.trim()}, ${stateName.trim()} - ${pincode.trim()}`,
      },
      createdAt: new Date().toISOString(),
    });
    clearCart();
    navigate("/order-success", { replace: true });
  };

  const inputClass = (field) =>
    `mt-1.5 min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition ${
      errors[field]
        ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
        : "border-slate-200 bg-white focus:border-blue-600"
    }`;

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Secure Demo Checkout
        </p>
        <h1 className="mt-1.5 text-2xl font-bold text-[#101828] sm:text-3xl">
          Checkout
        </h1>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-[1fr_360px]"
        >
          <div className="space-y-6">
            {/* 1. Customer Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                1. Customer Information
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Full Name
                  <input
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className={inputClass("fullName")}
                  />
                  {errors.fullName && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.fullName}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Email Address
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass("email")}
                  />
                  {errors.email && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.email}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Phone Number
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className={inputClass("phone")}
                  />
                  {errors.phone && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.phone}
                    </span>
                  )}
                </label>
              </div>
            </section>

            {/* 2. Delivery Address */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                2. Delivery Address
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  House / Street Address
                  <input
                    required
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat 402, MG Road"
                    className={inputClass("address")}
                  />
                  {errors.address && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.address}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  City
                  <input
                    required
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className={inputClass("city")}
                  />
                  {errors.city && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.city}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  State
                  <input
                    required
                    autoComplete="address-level1"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Karnataka"
                    className={inputClass("stateName")}
                  />
                  {errors.stateName && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.stateName}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  PIN Code
                  <input
                    required
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="560001"
                    className={inputClass("pincode")}
                  />
                  {errors.pincode && (
                    <span className="mt-1 block text-xs text-rose-600">
                      {errors.pincode}
                    </span>
                  )}
                </label>
              </div>
            </section>

            {/* 3. Delivery Options */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-[#101828] sm:text-lg">
                <Truck size={18} className="text-blue-600" />
                3. Delivery Options
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 transition ${
                    deliveryType === "standard"
                      ? "border-blue-600 bg-blue-50/50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryType === "standard"}
                      onChange={() => setDeliveryType("standard")}
                      className="mt-1 accent-blue-600"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#101828]">
                        Standard Delivery
                      </p>
                      <p className="text-xs text-slate-500">3–5 business days</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-emerald-700">
                    {standardShipping ? `₹${standardShipping}` : "Free"}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 transition ${
                    deliveryType === "express"
                      ? "border-blue-600 bg-blue-50/50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryType === "express"}
                      onChange={() => setDeliveryType("express")}
                      className="mt-1 accent-blue-600"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#101828]">
                        Express Delivery
                      </p>
                      <p className="text-xs text-slate-500">1–2 business days</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#101828]">₹199</span>
                </label>
              </div>
            </section>

            {/* 4. Payment Methods UI */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                4. Payment Method (Demo UI)
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {paymentMethods.map(({ id, title, subtitle, icon: Icon }) => (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                      paymentMethod === id
                        ? "border-blue-600 bg-blue-50/50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === id}
                      onChange={() => setPaymentMethod(id)}
                      className="mt-1 accent-blue-600"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 text-sm font-bold text-[#101828]">
                        <Icon size={16} className="shrink-0 text-blue-600" />
                        <span className="truncate">{title}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {subtitle}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
                Frontend demo UI only — no live payment gateway is connected and
                no real charge is made.
              </p>
            </section>
          </div>

          {/* 5. Order Summary & Place Order */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-xs md:sticky md:top-36">
            <h2 className="text-lg font-bold text-[#101828]">Order Summary</h2>
            <div className="mt-4 max-h-60 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.cartKey || item.id}
                  className="flex justify-between gap-3 text-sm text-slate-600"
                >
                  <span className="line-clamp-2">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 font-semibold text-[#101828]">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
              <p className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </p>
              {couponDiscount > 0 && (
                <p className="flex justify-between text-emerald-700">
                  <span>Discount ({couponCode})</span>
                  <span>-₹{couponDiscount.toLocaleString("en-IN")}</span>
                </p>
              )}
              <p className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>{shipping ? `₹${shipping}` : "Free"}</span>
              </p>
              <div className="border-t border-slate-100 pt-3">
                <p className="flex justify-between text-base font-bold text-[#101828]">
                  <span>Grand Total</span>
                  <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 min-h-[48px] w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Place demo order
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
