import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    eyebrow: "Latest Smartphones",
    title: "Discover the Generation of Smartphones",
    description:
      "Experience powerful performance and stunning innovation.",
    action: "Shop Smartphones",
    to: "/shop?category=smartphones",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600&auto=format&fit=crop&q=85",
    alt: "Flagship smartphones showcase",
  },
  {
    eyebrow: "Premium Laptops",
    title: "Power Your\nProductivity",
    description:
      "Explore powerful laptops for work, gaming, and creativity.",
    action: "Explore Laptops",
    to: "/shop?category=laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1600&auto=format&fit=crop&q=85",
    alt: "Premium laptop workspace",
  },
  {
    eyebrow: "Smart Accessories",
    title: "Upgrade Your\nEveryday Tech",
    description:
      "Discover premium accessories for your digital lifestyle.",
    action: "Explore Accessories",
    to: "/shop?category=computer-accessories",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&auto=format&fit=crop&q=85",
    alt: "Premium wireless audio and smart accessories",
  },
  {
    eyebrow: "Special Deals",
    title: "Unmissable Deals on\nPremium Electronics",
    description:
      "Get the best technology at exclusive prices.",
    action: "Explore Deals",
    to: "/shop?deals=true",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&auto=format&fit=crop&q=85",
    alt: "Curated collection of electronics on special offer",
  },
];

function Hero() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef(null);
  const slide = slides[active];

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      4500
    );
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction) =>
    setActive((current) => (current + direction + slides.length) % slides.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      move(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-[#101828] text-white"
      aria-label="Featured promotions"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((item, index) => (
        <div
          key={item.eyebrow}
          aria-hidden={index !== active}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={item.image}
            alt={index === active ? item.alt : ""}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101828] via-[#101828]/85 to-[#101828]/40 sm:bg-gradient-to-r sm:from-[#101828] sm:via-[#101828]/85 sm:to-[#101828]/20" />
        </div>
      ))}

      <div className="relative mx-auto flex min-h-[330px] max-w-7xl items-center px-4 pb-5 sm:min-h-[430px] sm:px-8 sm:pb-16 lg:min-h-[430px] lg:px-10">
        <div
          className="max-w-2xl animate-[fadeIn_.5s_ease-out]"
          key={slide.eyebrow}
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300 sm:mb-4 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            {slide.eyebrow}
          </p>
          <h1 className="whitespace-pre-line text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-200 sm:mt-5 sm:text-base">
            {slide.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
            <Link
              to={slide.to}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {slide.action}
              <ArrowUpRight size={17} />
            </Link>
            <Link
              to="/shop"
              className="hidden min-h-[44px] items-center rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 sm:inline-flex"
            >
              Browse Catalog
            </Link>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 flex items-center gap-2 sm:bottom-7 sm:right-8 sm:gap-3 lg:right-10">
          <span className="mr-1 text-xs font-medium tracking-widest text-white/75">
            0{active + 1}{" "}
            <span className="text-white/40">/ 0{slides.length}</span>
          </span>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous slide"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-[#101828]/40 transition hover:bg-white/15"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next slide"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-[#101828]/40 transition hover:bg-white/15"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <div
          className="absolute bottom-7 left-4 flex gap-2 sm:bottom-9 sm:left-8 lg:left-10"
          aria-label="Choose slide"
        >
          {slides.map((item, index) => (
            <button
              key={item.eyebrow}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={active === index}
              className={`h-1.5 rounded-full transition-all ${
                active === index
                  ? "w-7 bg-cyan-400 sm:w-8"
                  : "w-2.5 bg-white/40 hover:bg-white/75 sm:w-3"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
