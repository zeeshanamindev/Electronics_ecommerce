import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Heart,
  HelpCircle,
  LogOut,
  PackageCheck,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { useShop } from "../context/ShopContext";

function Account() {
  const { user, logout, orders, wishlistCount, cartCount } = useShop();
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: "/account" }} />;
  }

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const quickLinks = [
    {
      title: "My Orders",
      subtitle: `${orders.length} ${orders.length === 1 ? "order" : "orders"} placed`,
      to: "/my-orders",
      icon: PackageCheck,
    },
    {
      title: "Wishlist",
      subtitle: `${wishlistCount} saved ${wishlistCount === 1 ? "item" : "items"}`,
      to: "/wishlist",
      icon: Heart,
    },
    {
      title: "Shopping Cart",
      subtitle: `${cartCount} ${cartCount === 1 ? "item" : "items"} in cart`,
      to: "/cart",
      icon: ShoppingCart,
    },
    {
      title: "Customer Support",
      subtitle: "Questions or help with an order",
      to: "/contact",
      icon: HelpCircle,
    },
  ];

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-600 text-lg font-bold text-white sm:h-16 sm:w-16 sm:text-xl">
                {initials || <UserRound size={26} />}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                  Member Account
                </p>
                <h1 className="truncate text-xl font-semibold text-slate-950 sm:text-2xl">
                  {user.name}
                </h1>
                <p className="truncate text-sm text-slate-500">{user.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </section>

        <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {quickLinks.map(({ title, subtitle, to, icon: Icon }) => (
            <Link
              key={title}
              to={to}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-sm sm:p-5"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-slate-900">
                    {title}
                  </h2>
                  <p className="truncate text-xs text-slate-500 sm:text-sm">
                    {subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight size={18} className="shrink-0 text-slate-400" />
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

export default Account;
