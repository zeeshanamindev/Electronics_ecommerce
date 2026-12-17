import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

function Wishlist() {
  const { wishlist } = useShop();

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          Saved for Later
        </p>
        <h1 className="mt-1.5 text-2xl font-bold text-[#101828] sm:text-3xl">
          Your Wishlist
        </h1>

        {!wishlist.length ? (
          <div className="mt-7 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <Heart className="mx-auto text-slate-300" size={42} />
            <p className="mt-4 text-lg font-bold text-[#101828]">
              Your wishlist is empty
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Tap the heart icon on any product to save it here.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Wishlist;
