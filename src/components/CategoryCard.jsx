import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FALLBACK_IMAGE } from "../data/products";

function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.slug)}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-3"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-[#101828] transition group-hover:text-blue-600 sm:text-base">
            {category.name}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {category.count} Products
          </p>
        </div>

        <ArrowUpRight
          size={18}
          className="shrink-0 text-slate-400 transition group-hover:text-blue-600"
        />
      </div>
    </Link>
  );
}

export default CategoryCard;
