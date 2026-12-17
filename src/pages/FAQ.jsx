import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Are all products on ElectroMart covered by an official warranty?",
    a: "Yes. Every device includes a standard manufacturer warranty (typically 1 year) valid at authorized service centers.",
  },
  {
    q: "How fast is shipping and when is delivery free?",
    a: "Standard delivery is free on all orders above ₹999 and arrives within 3–5 business days. Express 1–2 business day shipping is available at checkout for ₹199.",
  },
  {
    q: "What is your return and replacement policy?",
    a: "Eligible unopened or defective electronics can be returned or replaced within 30 days of delivery with original packaging and accessories.",
  },
  {
    q: "Which coupon codes can I test in the demo cart?",
    a: "You can apply ELECTRO10 for 10% off your cart subtotal or SAVE500 for an instant ₹500 discount on the Cart page.",
  },
  {
    q: "Does this demo store process real payments?",
    a: "No. Checkout, coupons, wishlist, and order history run locally in your browser using React state and localStorage for demonstration purposes.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Help Center
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#101828] sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Quick answers about shipping, warranty, returns, and demo features.
        </p>

        <div className="mt-7 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#101828] sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-center sm:p-6">
          <p className="text-sm text-slate-600">
            Still have a question?{" "}
            <Link
              to="/contact"
              className="font-semibold text-blue-600 hover:underline"
            >
              Contact our support team
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default FAQ;
