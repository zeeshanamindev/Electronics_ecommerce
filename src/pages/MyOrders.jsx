import { Link } from "react-router-dom";
import { PackageCheck } from "lucide-react";
import { useShop } from "../context/ShopContext";

function MyOrders() {
  const { orders } = useShop();

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Order History
        </p>
        <h1 className="mt-1.5 text-2xl font-bold text-[#101828] sm:text-3xl">
          My Orders
        </h1>

        {!orders.length ? (
          <div className="mt-7 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <PackageCheck className="mx-auto text-slate-300" size={42} />
            <p className="mt-4 text-lg font-bold text-[#101828]">
              No orders yet
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Your completed demo checkouts will appear here.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-7 space-y-4">
            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-sm font-bold text-[#101828] sm:text-base">
                      Order #{order.id}
                    </p>
                    {order.paymentMethod && (
                      <p className="text-xs text-slate-500">
                        Payment: {order.paymentMethod}
                      </p>
                    )}
                  </div>
                  <time className="text-xs font-medium text-slate-500 sm:text-sm">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </div>

                <ul className="mt-3 divide-y divide-slate-100">
                  {order.items.map((item) => (
                    <li
                      key={item.cartKey || item.id}
                      className="flex justify-between gap-4 py-2.5 text-sm"
                    >
                      <span className="text-slate-700">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="shrink-0 font-semibold text-[#101828]">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <p className="text-xs font-medium text-amber-700">
                    Demo order · payment not processed
                  </p>
                  <p className="text-base font-bold text-[#101828]">
                    Total: ₹{order.total.toLocaleString("en-IN")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyOrders;
