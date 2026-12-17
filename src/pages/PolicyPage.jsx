import { Link } from "react-router-dom";

const POLICIES = {
  privacy: {
    eyebrow: "Legal & Data",
    title: "Privacy Policy",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "Information Stored Locally",
        body: "This ElectroMart frontend demo stores your cart, wishlist, recently viewed items, demo orders, and optional demo profile exclusively in your browser's localStorage. No personal data is transmitted to external servers.",
      },
      {
        heading: "Future Backend Integration",
        body: "When connected to an authentication and order-processing backend, only essential shipping, contact, and order details will be encrypted and used to fulfill your purchases.",
      },
    ],
  },
  terms: {
    eyebrow: "Legal & Usage",
    title: "Terms & Conditions",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "Use of Storefront",
        body: "Product pricing, specifications, and availability shown in ElectroMart are provided for interactive storefront demonstration and evaluation.",
      },
      {
        heading: "Warranty & Compliance",
        body: "All commercial electronics sold through authorized retail channels are subject to individual manufacturer warranty terms.",
      },
    ],
  },
  shipping: {
    eyebrow: "Customer Support",
    title: "Shipping Policy",
    updated: "Nationwide Delivery",
    sections: [
      {
        heading: "Standard & Express Shipping",
        body: "Orders above ₹999 qualify for free Standard Delivery (3–5 business days). Orders below ₹999 carry a flat ₹99 standard shipping fee. Express 1–2 day delivery is available for ₹199.",
      },
      {
        heading: "Package Protection",
        body: "High-value electronics ship in tamper-evident, shock-cushioned packaging with tracking updates provided upon dispatch.",
      },
    ],
  },
  returns: {
    eyebrow: "Customer Support",
    title: "Returns & Refunds",
    updated: "30-Day Window",
    sections: [
      {
        heading: "30-Day Return Eligibility",
        body: "Products may be returned within 30 days of delivery provided they include original boxes, manuals, serial tags, and included accessories.",
      },
      {
        heading: "Refund Processing",
        body: "Approved refunds are credited back to the original payment method within 5–7 business days after inspection.",
      },
    ],
  },
};

function PolicyPage({ type = "privacy" }) {
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          {policy.eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#101828] sm:text-4xl">
          {policy.title}
        </h1>
        <p className="mt-1.5 text-xs font-medium text-slate-500">
          {policy.updated}
        </p>

        <div className="mt-7 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
          {policy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                {section.heading}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <Link
          to="/shop"
          className="mt-6 inline-flex text-sm font-semibold text-blue-600 hover:underline"
        >
          ← Back to shopping
        </Link>
      </div>
    </main>
  );
}

export default PolicyPage;
