import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="grid min-h-[55vh] place-items-center bg-slate-50 px-4 py-16 text-center">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#101828]">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[42px] items-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Return home
          </Link>
          <Link
            to="/shop"
            className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600"
          >
            Browse shop
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
