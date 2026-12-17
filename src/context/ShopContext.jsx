import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ShopContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage("electromart-cart", []));
  const [savedForLater, setSavedForLater] = useState(() =>
    readStorage("electromart-saved", [])
  );
  const [wishlist, setWishlist] = useState(() =>
    readStorage("electromart-wishlist", [])
  );
  const [orders, setOrders] = useState(() =>
    readStorage("electromart-orders", [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    readStorage("electromart-recent", [])
  );
  const [user, setUser] = useState(() => readStorage("electromart-user", null));
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(
    () => localStorage.setItem("electromart-cart", JSON.stringify(cart)),
    [cart]
  );
  useEffect(
    () =>
      localStorage.setItem("electromart-saved", JSON.stringify(savedForLater)),
    [savedForLater]
  );
  useEffect(
    () => localStorage.setItem("electromart-wishlist", JSON.stringify(wishlist)),
    [wishlist]
  );
  useEffect(
    () => localStorage.setItem("electromart-orders", JSON.stringify(orders)),
    [orders]
  );
  useEffect(
    () =>
      localStorage.setItem("electromart-recent", JSON.stringify(recentlyViewed)),
    [recentlyViewed]
  );
  useEffect(() => {
    if (user) {
      localStorage.setItem("electromart-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("electromart-user");
    }
  }, [user]);

  const addToCart = useCallback((product, quantity = 1, selectedColor) => {
    const colorName = selectedColor || product.colors?.[0]?.name || "";
    const cartKey = `${product.id}-${colorName}`;
    setCart((items) => {
      const existing = items.find(
        (item) => (item.cartKey || `${item.id}-${item.selectedColor || ""}`) === cartKey
      );
      if (existing) {
        return items.map((item) =>
          (item.cartKey || `${item.id}-${item.selectedColor || ""}`) === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...items,
        {
          ...product,
          quantity,
          selectedColor: colorName,
          cartKey,
        },
      ];
    });
  }, []);

  const setQuantity = useCallback((keyOrId, quantity) => {
    setCart((items) =>
      items.map((item) =>
        item.cartKey === keyOrId || item.id === keyOrId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback((keyOrId) => {
    setCart((items) =>
      items.filter((item) => item.cartKey !== keyOrId && item.id !== keyOrId)
    );
  }, []);

  const saveForLater = useCallback((item) => {
    setCart((items) =>
      items.filter(
        (entry) =>
          entry.cartKey !== item.cartKey && entry.id !== item.id
      )
    );
    setSavedForLater((items) =>
      items.some((entry) => entry.id === item.id) ? items : [item, ...items]
    );
  }, []);

  const moveToCartFromSaved = useCallback(
    (item) => {
      setSavedForLater((items) => items.filter((entry) => entry.id !== item.id));
      addToCart(item, item.quantity || 1, item.selectedColor);
    },
    [addToCart]
  );

  const removeSavedItem = useCallback((id) => {
    setSavedForLater((items) => items.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const addOrder = useCallback((order) => {
    setOrders((items) => [order, ...items]);
    setLastOrder(order);
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((items) =>
      items.some((item) => item.id === product.id)
        ? items.filter((item) => item.id !== product.id)
        : [...items, product]
    );
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setWishlist((items) => items.filter((item) => item.id !== id));
  }, []);

  const addRecentlyViewed = useCallback((product) => {
    if (!product?.id) return;
    setRecentlyViewed((items) => {
      const filtered = items.filter((item) => item.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  }, []);

  const openQuickView = useCallback((product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const login = useCallback(({ email, name }) => {
    const derivedName =
      name?.trim() || email.split("@")[0].replace(/[._-]+/g, " ");
    const formattedName = derivedName.replace(/\b\w/g, (c) => c.toUpperCase());
    const nextUser = {
      name: formattedName || "ElectroMart Member",
      email: email.trim(),
      memberSince: new Date().toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      }),
    };
    setUser(nextUser);
    return nextUser;
  }, []);

  const register = useCallback(
    ({ name, email }) => login({ name, email }),
    [login]
  );
  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({
      cart,
      savedForLater,
      wishlist,
      orders,
      recentlyViewed,
      user,
      quickViewProduct,
      lastOrder,
      addToCart,
      setQuantity,
      removeFromCart,
      saveForLater,
      moveToCartFromSaved,
      removeSavedItem,
      clearCart,
      addOrder,
      toggleWishlist,
      removeFromWishlist,
      addRecentlyViewed,
      openQuickView,
      closeQuickView,
      login,
      register,
      logout,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      wishlistCount: wishlist.length,
      cartTotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      cartOriginalTotal: cart.reduce(
        (sum, item) => sum + (item.originalPrice || item.price) * item.quantity,
        0
      ),
    }),
    [
      cart,
      savedForLater,
      wishlist,
      orders,
      recentlyViewed,
      user,
      quickViewProduct,
      lastOrder,
      addToCart,
      setQuantity,
      removeFromCart,
      saveForLater,
      moveToCartFromSaved,
      removeSavedItem,
      clearCart,
      addOrder,
      toggleWishlist,
      removeFromWishlist,
      addRecentlyViewed,
      openQuickView,
      closeQuickView,
      login,
      register,
      logout,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
