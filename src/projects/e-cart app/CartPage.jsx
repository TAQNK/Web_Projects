import { useCallback, useMemo, useState } from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";

import { initialCartData } from "./data/cartData";

import CartHeader from "./components/cart/CartHeader";
import CartItems from "./components/cart/CartItems";
import OrderSummary from "./components/cart/OrderSummary";
import SavedItems from "./components/cart/SavedItems";

import { formatCurrency } from "./utils/formatCurrency";

const CartPage = () => {
  const [cartItems, setCartItems] = useState(
    initialCartData.items
  );

  const [savedItems, setSavedItems] = useState(
    initialCartData.savedItems
  );

  const [searchQuery, setSearchQuery] = useState("");

  // Total quantity of products, not the number of product types.
  const itemCount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [cartItems]
  );

  // Calculate all pricing from the current cart state.
  const summary = useMemo(() => {
    const subtotal = cartItems.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );

    const originalTotal = cartItems.reduce(
      (total, item) =>
        total + item.originalPrice * item.quantity,
      0
    );

    const savings = originalTotal - subtotal;

    const deliveryFee =
      subtotal === 0
        ? 0
        : subtotal >= initialCartData.shippingThreshold
          ? 0
          : initialCartData.deliveryFee;

    return {
      subtotal,
      savings,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
  }, [cartItems]);

  // Search within the cart.
  const visibleItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return cartItems;

    return cartItems.filter((item) =>
      `${item.name} ${item.brand} ${item.category}`
        .toLowerCase()
        .includes(query)
    );
  }, [cartItems, searchQuery]);

  // Increase or decrease quantity.
  const handleQuantityChange = useCallback(
    (id, change) => {
      setCartItems((currentItems) =>
        currentItems.map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: Math.max(
                  1,
                  item.quantity + change
                ),
              }
            : item
        )
      );
    },
    []
  );

  // Remove a product.
  const handleRemove = useCallback((id) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  }, []);

  // Save a product for later.
  const handleSaveForLater = useCallback(
    (id) => {
      const selectedItem = cartItems.find(
        (item) => item.id === id
      );

      if (!selectedItem) return;

      setSavedItems((currentItems) => [
        ...currentItems,
        selectedItem,
      ]);

      setCartItems((currentItems) =>
        currentItems.filter((item) => item.id !== id)
      );
    },
    [cartItems]
  );

  // Move a saved product back into the cart.
  const handleMoveToCart = useCallback(
    (id) => {
      const selectedItem = savedItems.find(
        (item) => item.id === id
      );

      if (!selectedItem) return;

      setCartItems((currentItems) => {
        const alreadyExists = currentItems.some(
          (item) => item.id === id
        );

        if (alreadyExists) {
          return currentItems.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity:
                    item.quantity + selectedItem.quantity,
                }
              : item
          );
        }

        return [...currentItems, selectedItem];
      });

      setSavedItems((currentItems) =>
        currentItems.filter((item) => item.id !== id)
      );
    },
    [savedItems]
  );

  const handleRemoveSaved = useCallback((id) => {
    setSavedItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  }, []);

  // Connect this URL to your checkout route when you create it.
  const handleCheckout = () => {
    window.location.assign("/checkout");
  };

  return (
    <div className="min-h-screen bg-[#FAF8F9] text-[#171717]">
      <CartHeader
        storeName={initialCartData.storeName}
        announcement={initialCartData.announcement}
        navLinks={initialCartData.navLinks}
        itemCount={itemCount}
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-8 lg:px-12">
        {/* Breadcrumb and heading */}
        <div className="mb-8">
          <button
            onClick={() => window.history.back()}
            className="mb-5 flex items-center gap-2 text-xs font-semibold text-gray-500 transition hover:text-[#C2185B]"
          >
            <ArrowLeft size={15} />
            Continue Shopping
          </button>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[3px] text-[#C2185B]">
                Your shopping experience
              </p>

              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Your Cart
                <span className="ml-3 text-xl font-medium text-red-900">
                  ({itemCount})
                </span>
              </h1>
            </div>

            <p className="hidden text-xs font-medium text-gray-400 sm:block">
              Curated choices. Just for you.
            </p>
          </div>
        </div>

        {/* Responsive cart layout */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="min-w-0">
            <CartItems
              items={visibleItems}
              cartItemCount={cartItems.length}
              searchQuery={searchQuery}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemove}
              onSave={handleSaveForLater}
            />

            <SavedItems
              items={savedItems}
              onMoveToCart={handleMoveToCart}
              onRemove={handleRemoveSaved}
            />
          </div>

          {cartItems.length > 0 && (
            <OrderSummary
              {...summary}
              itemCount={itemCount}
              shippingThreshold={
                initialCartData.shippingThreshold
              }
              deliveryMessage={
                initialCartData.deliveryMessage
              }
              perks={initialCartData.perks}
              onCheckout={handleCheckout}
            />
          )}
        </div>

        {/* Empty cart */}
        {cartItems.length === 0 && savedItems.length === 0 && (
          <div className="mt-7 rounded-2xl bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pink-50 text-[#C2185B]">
              <ShoppingBag size={29} />
            </div>

            <h2 className="mt-5 text-xl font-extrabold">
              Nothing in your bag yet
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-gray-400">
              Discover something you'll love and add it to your
              collection.
            </p>

            <button
              onClick={() => window.history.back()}
              className="mt-6 rounded-xl bg-[#7F1D1D] px-7 py-3 text-xs font-bold text-white transition hover:bg-[#C2185B]"
            >
              Explore Products
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-gray-200 pt-7 text-center text-[10px] font-semibold tracking-wider text-gray-400">
          <span>THOUGHTFULLY CURATED</span>
          <span className="text-[#C2185B]">✦</span>
          <span>SECURE SHOPPING</span>
          <span className="text-[#C2185B]">✦</span>
          <span>MADE FOR EVERYDAY</span>
        </div>
      </main>
    </div>
  );
};

export default CartPage;