import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileBottomNav from "./components/MobileBottomNav";
import QuickViewModal from "./components/QuickViewModal";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Categories from "./pages/Categories";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Account from "./pages/Account";
import MyOrders from "./pages/MyOrders";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import PolicyPage from "./pages/PolicyPage";
import NotFound from "./pages/NotFound";
import { ShopProvider } from "./context/ShopContext";

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, search]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <ScrollToTop />
        <div id="top" className="flex min-h-screen flex-col">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/search" element={<Shop />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/login" element={<Login key="login" defaultMode="login" />} />
              <Route
                path="/register"
                element={<Login key="register" defaultMode="register" />}
              />
              <Route path="/account" element={<Account />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route
                path="/privacy-policy"
                element={<PolicyPage type="privacy" />}
              />
              <Route path="/terms" element={<PolicyPage type="terms" />} />
              <Route
                path="/shipping-policy"
                element={<PolicyPage type="shipping" />}
              />
              <Route
                path="/returns-refunds"
                element={<PolicyPage type="returns" />}
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
          <MobileBottomNav />
          <QuickViewModal />
        </div>
      </ShopProvider>
    </BrowserRouter>
  );
}

export default App;
