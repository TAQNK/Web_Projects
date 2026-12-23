import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { formatCurrency } from "../../utils/formatCurrency";

const SavedItems = ({ items, onMoveToCart, onRemove }) => {
  if (!items.length) return null;

  return (
    <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.035)] sm:p-7">
      <div className="mb-5 flex items-center gap-2">
        <Heart size={19} className="text-[#C2185B]" />
        <h2 className="text-lg font-extrabold">Saved for Later</h2>
        <span className="rounded-full bg-pink-50 px-2 py-1 text-[10px] font-bold text-[#C2185B]">
          {items.length}
        </span>
      </div>

      <div className="divide-y divide-gray-100">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 py-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 rounded-xl bg-gray-50 object-cover"
              loading="lazy"
            />

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-gray-400">
                {item.brand}
              </p>
              <h3 className="mt-1 truncate text-sm font-bold">
                {item.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-[#7F1D1D]">
                {formatCurrency(item.price)}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onMoveToCart(item.id)}
                className="flex items-center gap-1 text-xs font-bold text-[#C2185B] hover:text-[#7F1D1D]"
              >
                <ShoppingCart size={15} />
                <span className="hidden sm:inline">Move to cart</span>
              </button>

              <button
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.name} from saved items`}
                className="text-gray-400 transition hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SavedItems;