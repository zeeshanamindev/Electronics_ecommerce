import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  Clock,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import {
  categories,
  FALLBACK_IMAGE,
  featuredBrands,
  products,
} from "../data/products";
import { useShop } from "../context/ShopContext";

const promises = [
  {
    Icon: Truck,
    title: "Express Free Delivery",
    detail: "Free insured shipping on orders above ₹999",
  },
  {
    Icon: ShieldCheck,
    title: "100% Genuine Warranty",
    detail: "Authorized brand warranty on every device",
  },
  {
    Icon: RotateCcw,
    title: "30-Day Easy Returns",
    detail: "Hassle-free replacement & return pickup",
  },
  {
    Icon: Headphones,
    title: "Tech Specialist Support",
    detail: "Dedicated guidance before & after purchase",
  },
];

const testimonials = [
  {
    name: "Rohan Kulkarni",
    city: "Bengaluru",
    product: "MacBook Pro 14 M4 Pro",
    quote:
      "Fast delivery, factory-sealed packaging, and the specification comparison made picking the right configuration effortless.",
  },
  {
    name: "Ananya Nair",
    city: "Mumbai",
    product: "Sony WH-1000XM5",
    quote:
      "Love the clean layout and instant quick view. Ordered on Friday morning and had my headphones by Saturday afternoon.",
  },
  {
    name: "Vikramaditya Mehta",
    city: "Delhi NCR",
    product: "Samsung Galaxy S25 Ultra",
    quote:
      "Genuine pricing with clear discount breakdowns and transparent delivery tracking. Feels like a flagship brand store.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  to = "/shop",
  ctaLabel = "View all",
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 sm:text-xs">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#101828] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-xs text-slate-500 sm:text-sm md:text-base">
            {description}
          </p>
        )}
      </div>

      <Link
        to={to}
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-50 sm:px-4 sm:py-2 sm:text-sm"
      >
        {ctaLabel}
        <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}

function FlashCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    "0"
  );
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-xs sm:text-sm">
      <Clock size={15} className="text-cyan-400" />
      <span className="text-slate-300">Ends in</span>
      <span className="font-mono font-bold tracking-wider text-cyan-300">
        {hours}:{minutes}:{seconds}
      </span>
    </div>
  );
}

function Home() {
  const { recentlyViewed } = useShop();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const trendingProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);
  const flashDeals = [...products]
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 4);
  const smartphones = products
    .filter((p) => p.category === "smartphones")
    .slice(0, 4);
  const laptopsAndAccessories = products
    .filter(
      (p) =>
        p.category === "laptops" || p.category === "computer-accessories"
    )
    .slice(0, 4);
  const audioCollection = products
    .filter(
      (p) =>
        p.category === "headphones" ||
        p.category === "earbuds" ||
        p.category === "speakers"
    )
    .slice(0, 4);
  const wearablesCollection = products
    .filter((p) => p.category === "smartwatches")
    .slice(0, 4);
  const gamingCollection = products
    .filter(
      (p) =>
        p.category === "gaming-consoles" ||
        p.category === "gaming-accessories"
    )
    .slice(0, 4);

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <main>
      {/* 1. Hero Auto Slider */}
      <Hero />

      {/* 2. Featured Categories */}
      <section className="border-b border-slate-200/70 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Browse Departments"
            title="Featured Categories"
            description="Shop across 12 curated electronics categories."
            to="/categories"
            ctaLabel="All categories"
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Trending Products */}
      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Right Now"
            title="Trending Products"
            description="High-demand flagships and everyday essentials."
            to="/shop?sort=popular"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Selling Products */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Favorites"
            title="Best Selling Products"
            description="Top-rated electronics trusted by thousands of shoppers."
            to="/shop?sort=popular"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Flash Sale / Special Offers */}
      <section className="bg-[#101828] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
                <Zap size={14} />
                Limited Time Offers
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
                Flash Sale &amp; Top Discounts
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <FlashCountdown />
              <Link
                to="/shop?deals=true"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"
              >
                All Deals
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {flashDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Just Landed"
            title="New Arrivals"
            description="The latest hardware releases across mobile, computing, and audio."
            to="/shop?sort=newest"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

   {/* 7. Featured Brands */}
<section className="border-y border-slate-200/70 bg-white py-10 sm:py-12">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-6 flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Official Storefronts
        </p>
        <h2 className="mt-1 text-xl font-bold text-[#101828] sm:text-2xl">
          Featured Global Brands
        </h2>
      </div>
      <Link
        to="/shop"
        className="text-xs font-semibold text-blue-600 hover:underline sm:text-sm"
      >
        Explore all brands →
      </Link>
    </div>

    <div className="brand-marquee-wrapper relative overflow-hidden">
      {/* Optional edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-14" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-14" />

      <div className="brand-marquee-track gap-4 py-1">
        {[...featuredBrands, ...featuredBrands].map((brand, index) => (
          <Link
            key={`${brand.name}-${index}`}
            to={`/shop?brand=${encodeURIComponent(brand.name)}`}
            aria-label={brand.name}
            className="group flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-1 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:h-20 sm:w-38"
          >
            <img
              src={brand.logo}
              alt={brand.name}
              className="max-h-10 w-auto max-w-[120px] object-contain sm:max-h-12 sm:max-w-[140px]"
              loading="lazy"
            />
          </Link>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* 8. Premium Smartphone Collection */}
      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Flagship Mobility"
            title="Premium Smartphone Collection"
            description="Pro camera systems, titanium builds, and ultra-fast 5G silicon."
            to="/shop?category=smartphones"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {smartphones.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Laptop & Computer Collection */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Work & Create"
            title="Laptop &amp; Computer Collection"
            description="Pro workstations, OLED ultrabooks, and precision desktop gear."
            to="/shop?category=laptops"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {laptopsAndAccessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Dual Promotional Banners */}
      <section className="bg-slate-50 py-8 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#101828] p-6 text-white sm:p-8">
            <img
              src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1000&auto=format&fit=crop&q=80"
              alt="4K Smart TV setup"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative max-w-sm">
              <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                Home Cinema
              </span>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                4K OLED &amp; QLED Smart TVs
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-200 sm:text-sm">
                Cinema-grade contrast with 120Hz gaming support for your living room.
              </p>
              <Link
                to="/shop?category=smart-tvs"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#101828] transition hover:bg-cyan-100 sm:text-sm"
              >
                Shop Smart TVs <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-blue-950 p-6 text-white sm:p-8">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&auto=format&fit=crop&q=80"
              alt="Mirrorless Creator Camera"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative max-w-sm">
              <span className="rounded-full bg-blue-500/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200">
                Creator Studio
              </span>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Mirrorless Cameras &amp; Kits
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-200 sm:text-sm">
                Capture crisp 4K video and low-light portraits with precision optics.
              </p>
              <Link
                to="/shop?category=cameras"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500 sm:text-sm"
              >
                Explore Cameras <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Audio and Headphones Collection */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Studio Acoustics"
            title="Audio &amp; Headphones Collection"
            description="Active noise cancelling over-ears, earbuds, and portable speakers."
            to="/shop?category=headphones"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {audioCollection.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. Smartwatch and Wearables */}
      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fitness & Health"
            title="Smartwatches &amp; Wearables"
            description="AMOLED displays, ECG monitoring, and titanium rugged builds."
            to="/shop?category=smartwatches"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {wearablesCollection.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 13. Gaming Accessories & Consoles */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Next-Gen Play"
            title="Gaming Consoles &amp; Accessories"
            description="120fps consoles, pro controllers, and ultra-lightweight peripherals."
            to="/shop?category=gaming-accessories"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {gamingCollection.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 14. Why Choose Us */}
      <section className="border-y border-slate-200/70 bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              The ElectroMart Standard
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#101828] sm:text-3xl">
              Why Shop With Us
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {promises.map(({ Icon, title, detail }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#101828] sm:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-sm">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Customer Testimonials */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex items-center gap-2">
            <Award className="text-blue-600" size={22} />
            <h2 className="text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl">
              Trusted by Tech Enthusiasts
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {testimonials.map((review) => (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3">
                  <p className="text-sm font-bold text-[#101828]">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {review.city} · Purchased {review.product}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 16. Recently Viewed Products */}
      {/* {recentlyViewed.length > 0 && (
        <section className="border-t border-slate-200/70 bg-slate-50 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Pick Up Where You Left Off"
              title="Recently Viewed"
              to="/shop"
            />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {recentlyViewed.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )} */}

      {/* 17. Newsletter Subscription */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-3xl bg-gradient-to-br from-[#101828] to-slate-900 px-5 py-8 text-white sm:px-10 sm:py-11 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
              <Sparkles size={14} />
              The ElectroMart Insider
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Early access to launches &amp; member drops.
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Curated release alerts, buying guides, and flash deal invites — no
              spam.
            </p>
          </div>

          <form
            onSubmit={submitNewsletter}
            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="min-h-[46px] flex-1 rounded-xl border border-slate-700 bg-slate-900/90 px-4 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-400"
            />
            <button
              type="submit"
              className="min-h-[46px] shrink-0 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p
              role="status"
              className="text-xs font-medium text-cyan-300 lg:basis-full"
            >
              Thanks! Newsletter UI recorded your preference (connect a mailing
              service in production).
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
