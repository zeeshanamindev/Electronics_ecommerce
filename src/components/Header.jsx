import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Headphones,
  Heart,
  Info,
  LayoutGrid,
  Menu,
  PackageCheck,
  Phone,
  Search,
  ShoppingCart,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { categories, FALLBACK_IMAGE, products } from "../data/products";

function Header() {
  const location = useLocation();
  const currentRouteKey = `${location.pathname}${location.search}`;
  const [drawerRoute, setDrawerRoute] = useState("");
  const [mobileSearchRoute, setMobileSearchRoute] = useState("");
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [search, setSearch] = useState("");

  const drawerOpen = drawerRoute === currentRouteKey;
  const mobileSearchOpen = mobileSearchRoute === currentRouteKey;
  const setDrawerOpen = (open) => setDrawerRoute(open ? currentRouteKey : "");
  const setMobileSearchOpen = (next) => {
    const shouldOpen =
      typeof next === "function" ? next(mobileSearchOpen) : next;
    setMobileSearchRoute(shouldOpen ? currentRouteKey : "");
  };

  const searchContainerRef = useRef(null);
  const navigate = useNavigate();
  const { cartCount, wishlistCount, user } = useShop();

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchSuggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return { matchedCategories: [], matchedProducts: [] };
    const matchedCategories = categories
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 3);
    const matchedProducts = products
      .filter((p) =>
        `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q)
      )
      .slice(0, 5);
    return { matchedCategories, matchedProducts };
  }, [search]);

  const hasSuggestions =
    search.trim().length > 0 &&
    (searchSuggestions.matchedCategories.length > 0 ||
      searchSuggestions.matchedProducts.length > 0);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories", hasMega: true },
    { name: "Deals", path: "/shop?deals=true" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setDrawerOpen(false);
      setMobileSearchOpen(false);
      setSearchFocused(false);
    }
  };

  const linkClass = (link) => ({ isActive }) => {
    const isShopAll =
      link.name === "Shop" &&
      location.pathname === "/shop" &&
      !location.search.includes("deals=true");
    const isDeals =
      link.name === "Deals" &&
      location.pathname === "/shop" &&
      location.search.includes("deals=true");
    const active =
      link.name === "Shop"
        ? isShopAll
        : link.name === "Deals"
          ? isDeals
          : isActive;

    return `inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
      active
        ? "font-semibold text-blue-600"
        : "text-slate-700 hover:text-blue-600"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#101828] px-3 py-1.5 text-white sm:px-4 sm:py-2">
        <div className="mx-auto flex max-w-7xl items-center justify-center text-center text-[11px] sm:text-xs md:text-sm">
          <p className="truncate">
            <span className="font-semibold text-[#F59E0B]">
              ElectroMart Exclusive:
            </span>{" "}
            Free Express Shipping Above ₹999 · 1-Year Brand Warranty
          </p>
        </div>
      </div>

      {/* Mobile Compact Header (< 768px) */}
      <div className="border-b border-slate-100 md:hidden">
        <div className="flex h-14 items-center justify-between gap-1.5 px-2.5 xs:px-3.5">
          <div className="flex min-w-0 items-center gap-1.5 xs:gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-800 transition hover:bg-slate-100"
              aria-label="Open category menu"
              aria-expanded={drawerOpen}
            >
              <Menu size={21} />
            </button>

            <Link to="/" className="flex min-w-0 items-center gap-1.5 xs:gap-2">
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-blue-600 text-white xs:h-8 xs:w-8">
                <Headphones size={16} />
              </div>
              <span className="whitespace-nowrap text-[15px] font-extrabold tracking-tight text-[#101828] xs:text-base">
                Electro<span className="text-blue-600">Mart</span>
              </span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-0.5 xs:gap-1">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label={mobileSearchOpen ? "Close search" : "Search products"}
              aria-expanded={mobileSearchOpen}
              className={`grid h-9 w-9 place-items-center rounded-xl transition xs:h-10 xs:w-10 ${
                mobileSearchOpen
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {mobileSearchOpen ? <X size={19} /> : <Search size={19} />}
            </button>

            <Link
              to="/wishlist"
              className="relative grid h-9 w-9 place-items-center rounded-xl text-slate-700 transition hover:bg-slate-100 xs:h-10 xs:w-10"
              aria-label="Wishlist"
            >
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative grid h-9 w-9 place-items-center rounded-xl text-slate-700 transition hover:bg-slate-100 xs:h-10 xs:w-10"
              aria-label="Shopping Cart"
            >
              <ShoppingCart size={19} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Collapsible Mobile Search Bar with Live Suggestions */}
        {mobileSearchOpen && (
          <div className="relative border-t border-slate-100 bg-white px-3.5 py-2.5">
            <form
              onSubmit={handleSearch}
              className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-blue-600 focus-within:bg-white"
            >
              <Search size={17} className="shrink-0 text-slate-400" />
              <input
                type="search"
                autoFocus
                placeholder="Search smartphones, laptops, brands..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent px-2.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Go
              </button>
            </form>

            {hasSuggestions && (
              <div className="mt-2 max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
                {searchSuggestions.matchedProducts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    onClick={() => {
                      setMobileSearchOpen(false);
                      setSearch("");
                    }}
                    className="flex items-center gap-3 border-b border-slate-100 px-3 py-2.5 last:border-b-0 hover:bg-slate-50"
                  >
                    <img
                      src={item.image}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="h-9 w-9 shrink-0 rounded-lg bg-slate-50 object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {item.brand} · ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tablet / Laptop / Desktop Header (>= 768px) */}
      <div className="hidden border-b border-slate-100 md:block">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-6">
            <Link to="/" className="flex shrink-0 items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-xs">
                <Headphones size={22} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight text-[#101828] lg:text-2xl">
                  Electro<span className="text-blue-600">Mart</span>
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Premium Tech Store
                </p>
              </div>
            </Link>

            {/* Desktop Search with Suggestions */}
            <div ref={searchContainerRef} className="relative flex max-w-xl flex-1">
              <form onSubmit={handleSearch} className="w-full">
                <div className="flex w-full items-center rounded-xl border border-slate-200/80 bg-slate-100/80 px-3.5 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <Search size={18} className="shrink-0 text-slate-400" />
                  <input
                    type="search"
                    placeholder="Search smartphones, laptops, Sony, Apple..."
                    value={search}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setSearchFocused(true);
                    }}
                    className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Search
                  </button>
                </div>
              </form>

              {searchFocused && hasSuggestions && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  {searchSuggestions.matchedCategories.length > 0 && (
                    <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-2.5">
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Categories
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {searchSuggestions.matchedCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                            onClick={() => {
                              setSearchFocused(false);
                              setSearch("");
                            }}
                            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-slate-100">
                    {searchSuggestions.matchedProducts.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearch("");
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-slate-50"
                      >
                        <img
                          src={item.image}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="h-10 w-10 shrink-0 rounded-lg bg-slate-50 object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.brand} · {item.category}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-bold text-slate-900">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-5">
              <Link
                to={user ? "/account" : "/login"}
                className="flex items-center gap-2 text-slate-700 transition hover:text-blue-600"
              >
                <UserRound size={22} />
                <div className="leading-tight">
                  <p className="text-[11px] text-slate-500">
                    {user ? `Hi, ${user.name.split(" ")[0]}` : "Hello, Sign in"}
                  </p>
                  <p className="text-sm font-semibold">Account</p>
                </div>
              </Link>

              <Link
                to="/wishlist"
                className="relative text-slate-700 transition hover:text-blue-600"
                aria-label="Wishlist"
              >
                <Heart size={22} />
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              </Link>

              <Link
                to="/cart"
                className="relative text-slate-700 transition hover:text-blue-600"
                aria-label="Shopping Cart"
              >
                <ShoppingCart size={23} />
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Navigation Bar + Mega Menu (>= 768px) */}
      <nav
        aria-label="Primary navigation"
        className="relative hidden border-b border-slate-100 bg-white md:block"
        onMouseLeave={() => setMegaMenuOpen(false)}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-12 items-center justify-between gap-4">
            <div className="flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) =>
                link.hasMega ? (
                  <div
                    key={link.name}
                    className="flex h-12 items-center"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                  >
                    <NavLink
                      to={link.path}
                      className={linkClass(link)}
                    >
                      {link.name}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          megaMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </NavLink>
                  </div>
                ) : (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.path === "/"}
                    className={linkClass(link)}
                  >
                    {link.name}
                  </NavLink>
                )
              )}
            </div>

            <Link
              to="/shop?deals=true"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              <Sparkles size={14} className="text-cyan-600" />
              Flash Deals
            </Link>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        {megaMenuOpen && (
          <div className="absolute inset-x-0 top-full z-40 border-b border-slate-200 bg-white shadow-xl">
            <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Shop by Department
                </p>
                <Link
                  to="/categories"
                  onClick={() => setMegaMenuOpen(false)}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  View all 12 categories →
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3 lg:grid-cols-4">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                    onClick={() => setMegaMenuOpen(false)}
                    className="group flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 transition hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <img
                      src={cat.image}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="h-11 w-11 shrink-0 rounded-lg bg-slate-100 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                        {cat.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Category & Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#101828]/55 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative flex h-full w-[86%] max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2"
              >
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
                  <Headphones size={18} />
                </div>
                <span className="text-lg font-extrabold text-[#101828]">
                  Electro<span className="text-blue-600">Mart</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 pb-24">
              <form
                onSubmit={handleSearch}
                className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3"
              >
                <Search size={17} className="shrink-0 text-slate-400" />
                <input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent px-2.5 py-2.5 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="text-xs font-semibold text-blue-600"
                >
                  Search
                </button>
              </form>

              <div className="mt-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Categories
                  </p>
                  <Link
                    to="/categories"
                    onClick={() => setDrawerOpen(false)}
                    className="text-xs font-semibold text-blue-600"
                  >
                    View all
                  </Link>
                </div>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between rounded-xl px-2 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={cat.image}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="h-8 w-8 rounded-lg bg-slate-100 object-cover"
                        />
                        <span>{cat.name}</span>
                      </div>
                      <ChevronRight size={16} className="text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Explore
                </p>
                <div className="space-y-1">
                  <Link
                    to="/shop?deals=true"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Sparkles size={18} className="text-cyan-600" />
                    Special Deals
                  </Link>
                  <Link
                    to="/categories"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <LayoutGrid size={18} className="text-blue-600" />
                    All Categories
                  </Link>
                  <Link
                    to="/my-orders"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <PackageCheck size={18} className="text-blue-600" />
                    My Orders
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Info size={18} className="text-blue-600" />
                    About Us
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Phone size={18} className="text-blue-600" />
                    Contact Us
                  </Link>
                  <Link
                    to={user ? "/account" : "/login"}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <UserRound size={18} className="text-blue-600" />
                    {user ? `Account (${user.name})` : "Sign In / Register"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
