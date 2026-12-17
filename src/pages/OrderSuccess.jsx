import { Link } from "react-router-dom";
import { CheckCircle2, PackageCheck, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";

function OrderSuccess() {
  const { lastOrder, orders } = useShop();
  const order = lastOrder || orders[0];

  if (!order) {
    return (
      <main className="grid min-h-[55vh] place-items-center bg-slate-50 px-4 py-12">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <ShoppingBag className="mx-auto text-slate-300" size={42} />
          <h1 className="mt-4 text-xl font-bold text-[#101828]">
            No recent order found
          </h1>
          <Link
            to="/shop"
            className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="grid min-h-[60vh] place-items-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-9">
        <div className="text-center">
          <CheckCircle2 className="mx-auto text-emerald-600" size={52} />
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            Demo Order Confirmed
          </p>
          <h1 className="mt-1.5 text-2xl font-bold text-[#101828] sm:text-3xl">
            Thank you for your order!
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Order <span className="font-semibold text-[#101828]">#{order.id}</span>{" "}
            has been saved to your local order history. No real payment was
            processed.
          </p>
        </div>

        <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm">
          {order.customer?.address && (
            <p className="text-slate-600">
              <span className="font-semibold text-[#101828]">Deliver to: </span>
              {order.customer.fullName} — {order.customer.address}
            </p>
          )}
          {order.paymentMethod && (
            <p className="text-slate-600">
              <span className="font-semibold text-[#101828]">
                Selected Payment:{" "}
              </span>
              {order.paymentMethod}
            </p>
          )}
          <div className="border-t border-slate-200 pt-3">
            <p className="flex justify-between font-bold text-[#101828]">
              <span>Total Amount</span>
              <span>₹{order.total.toLocaleString("en-IN")}</span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            to="/my-orders"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <PackageCheck size={17} />
            View my orders
          </Link>
          <Link
            to="/shop"
            className="flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
          >
            Continue shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

export default OrderSuccess;
