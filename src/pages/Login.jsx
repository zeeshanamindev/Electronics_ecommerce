import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Headphones } from "lucide-react";
import { useShop } from "../context/ShopContext";

function Login({ defaultMode = "login" }) {
  const { user, login, register } = useShop();
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState(
    location.pathname === "/register" ? "register" : defaultMode
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  if (user) {
    return <Navigate to={location.state?.from || "/account"} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) return;
    if (mode === "register") {
      register({ name, email });
    } else {
      login({ email });
    }
    navigate(location.state?.from || "/account", { replace: true });
  };

  return (
    <main className="grid min-h-[62vh] place-items-center bg-slate-50 px-4 py-8 sm:px-5 sm:py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
            <Headphones size={21} />
          </span>
          <span>
            Electro<span className="text-blue-600">Mart</span>
          </span>
        </Link>

        <div className="mt-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`min-h-[40px] rounded-lg text-sm font-semibold transition ${
              mode === "login"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`min-h-[40px] rounded-lg text-sm font-semibold transition ${
              mode === "register"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Create account
          </button>
        </div>

        <h1 className="mt-6 text-2xl font-semibold text-slate-950">
          {mode === "register" ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          {mode === "register"
            ? "Join ElectroMart to track orders and manage your wishlist."
            : "Sign in to view your orders, saved items, and account."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <label className="block text-sm font-medium text-slate-700">
              Full name
              <input
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
              />
            </label>
          )}

          <label className="block text-sm font-medium text-slate-700">
            Email address
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Password
            <div className="relative mt-1.5">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "register" ? "new-password" : "current-password"
                }
                required
                minLength={4}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-11 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="min-h-[46px] w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {mode === "register" ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          {mode === "register" ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-semibold text-blue-600 hover:underline"
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              New to ElectroMart?{" "}
              <button
                type="button"
                onClick={() => setMode("register")}
                className="font-semibold text-blue-600 hover:underline"
              >
                Create an account
              </button>
            </>
          )}
        </p>
      </section>
    </main>
  );
}

export default Login;
