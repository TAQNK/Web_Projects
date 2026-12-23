import {
  Plus,
  Minus,
  Trash2,
  Bookmark,
  Star,
} from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";

const CartItem = ({
  item,
  onQuantityChange,
  onRemove,
  onSave,
}) => {
  const discount = Math.round(
    ((item.originalPrice - item.price) / item.originalPrice) * 100
  );

  return (
    <article className="flex flex-col gap-4 border-b border-gray-100 py-6 sm:flex-row sm:gap-6">
      <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-[#f7f5f5] sm:h-44 sm:w-40">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-1 text-[9px] font-bold tracking-wider text-[#7F1D1D] shadow-sm">
          {item.badge}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.5px] text-[#C2185B]">
                {item.brand}
              </p>

              <h3 className="text-base font-bold text-[#171717] sm:text-lg">
                {item.name}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {item.category} · {item.variant}
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-lg font-extrabold text-[#171717]">
                {formatCurrency(item.price * item.quantity)}
              </p>

              {item.originalPrice > item.price && (
                <>
                  <p className="text-xs text-gray-400 line-through">
                    {formatCurrency(item.originalPrice * item.quantity)}
                  </p>

                  <p className="mt-1 text-[10px] font-bold text-[#C2185B]">
                    {discount}% OFF
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1 text-xs text-gray-500">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gray-700">
              {item.rating}
            </span>
            <span>({item.reviews.toLocaleString("en-IN")} reviews)</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {/* Quantity controls */}
          <div className="flex items-center rounded-full border border-gray-200">
            <button
              onClick={() => onQuantityChange(item.id, -1)}
              disabled={item.quantity <= 1}
              aria-label={`Decrease quantity of ${item.name}`}
              className="p-2.5 text-gray-600 transition hover:text-[#C2185B] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-8 text-center text-xs font-bold">
              {item.quantity}
            </span>

            <button
              onClick={() => onQuantityChange(item.id, 1)}
              aria-label={`Increase quantity of ${item.name}`}
              className="p-2.5 text-gray-600 transition hover:text-[#C2185B]"
            >
              <Plus size={14} />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onSave(item.id)}
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 transition hover:text-[#C2185B]"
            >
              <Bookmark size={15} />
              Save for later
            </button>

            <button
              onClick={() => onRemove(item.id)}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#7F1D1D] transition hover:text-red-600"
            >
              <Trash2 size={15} />
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CartItem;