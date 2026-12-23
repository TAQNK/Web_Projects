import { ShoppingBag } from "lucide-react";
import CartItem from "./CartItem";

const CartItems = ({
  items,
  cartItemCount,
  searchQuery,
  onQuantityChange,
  onRemove,
  onSave,
}) => {


    if (cartItemCount === 0 && !searchQuery) return null;
  return (
    <section className="rounded-2xl border border-gray-100 bg-white px-5 shadow-[0px_4px_20px_rgba(0,0,0,0.035)] sm:px-7">
      <div className="flex items-center justify-between border-b border-gray-100 py-6">
        <div>
          <h2 className="text-xl font-extrabold text-[#171717]">
            Shopping Cart
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            {cartItemCount} different products in your bag
          </p>
        </div>

        <ShoppingBag size={23} className="text-[#C2185B]" />
      </div>

      {items.length > 0 ? (
        items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onQuantityChange={onQuantityChange}
            onRemove={onRemove}
            onSave={onSave}
          />
        ))
      ) : (
        <div className="py-16 text-center">
          <ShoppingBag size={38} className="mx-auto text-gray-300" />
          <h3 className="mt-4 font-bold text-gray-800">
            {searchQuery ? "No matching products" : "Your cart is empty"}
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            {searchQuery
              ? "Try searching with another product name."
              : "Looks like you haven't added anything yet."}
          </p>
        </div>
      )}
    </section>
  );
};

export default CartItems;