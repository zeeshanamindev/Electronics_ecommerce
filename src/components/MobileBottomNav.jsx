import { NavLink, useLocation } from "react-router-dom";
import { Home, LayoutGrid, ShoppingCart, UserRound } from "lucide-react";
import { useShop } from "../context/ShopContext";

function MobileBottomNav() {
  const { cartCount, user } = useShop();
  const { pathname } = useLocation();

  const accountPath = user ? "/account" : "/login";

  const navItems = [
    {
      label: "Home",
      to: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    {
      label: "Category",
      to: "/categories",
      icon: LayoutGrid,
      isActive: pathname === "/categories" || pathname === "/shop",
    },
    {
      label: "Account",
      to: accountPath,
      icon: UserRound,
      isActive:
        pathname === "/account" ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname === "/my-orders",
    },
    {
      label: "Cart",
      to: "/cart",
      icon: ShoppingCart,
      badge: cartCount,
      isActive: pathname === "/cart",
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/90 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_-6px_rgba(15,23,42,0.1)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-4">
        {navItems.map(({ label, to, icon: Icon, badge, isActive }) => (
          <NavLink
            key={label}
            to={to}
            end={to === "/"}
            aria-current={isActive ? "page" : undefined}
            className={`group relative flex min-h-[60px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-all duration-200 ${
              isActive
                ? "text-blue-600"
                : "text-slate-500 hover:text-slate-900 active:scale-95"
            }`}
          >
            <span
              className={`absolute top-0 h-0.5 w-8 rounded-full transition-all duration-200 ${
                isActive ? "bg-blue-600 opacity-100" : "bg-transparent opacity-0"
              }`}
            />
            <span
              className={`relative flex h-8 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                isActive ? "bg-blue-50 text-blue-600" : "group-hover:bg-slate-100"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.3 : 1.9} />
              {typeof badge === "number" && badge > 0 && (
                <span className="absolute -top-0.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
            </span>
            <span
              className={`leading-tight transition-colors duration-200 ${
                isActive ? "font-semibold text-blue-600" : "font-medium"
              }`}
            >
              {label}
            </span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default MobileBottomNav;
