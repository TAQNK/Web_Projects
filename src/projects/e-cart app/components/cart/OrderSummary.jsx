import {
  ShieldCheck,
  RefreshCw,
  Truck,
  LockKeyhole,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";

const perkIcons = {
  shield: ShieldCheck,
  return: RefreshCw,
  delivery: Truck,
};

const OrderSummary = ({
  subtotal,
  savings,
  deliveryFee,
  total,
  itemCount,
  shippingThreshold,
  deliveryMessage,
  perks,
  onCheckout,
}) => {
  const remaining = Math.max(0, shippingThreshold - subtotal);

  const progress = Math.min(
    (subtotal / shippingThreshold) * 100,
    100
  );

  return (
    <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-[0px_4px_24px_rgba(0,0,0,0.05)] sm:p-7 lg:sticky lg:top-6">
      <h2 className="text-lg font-extrabold text-[#171717]">
        Order Summary
      </h2>

      <p className="mt-1 text-xs text-gray-400">
        Your purchase at a glance
      </p>

      {/* Free delivery progress */}
      <div className="mt-6 rounded-xl bg-[#faf5f7] p-4">
        {remaining > 0 ? (
          <p className="text-xs leading-5 text-gray-600">
            Add{" "}
            <span className="font-extrabold text-[#C2185B]">
              {formatCurrency(remaining)}
            </span>{" "}
            more to unlock free delivery.
          </p>
        ) : (
          <p className="flex items-center gap-2 text-xs font-bold text-[#C2185B]">
            <CheckCircle2 size={15} />
            You've unlocked free delivery!
          </p>
        )}

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-[#C2185B] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Price breakdown */}
      <div className="mt-6 space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">
            Subtotal ({itemCount} items)
          </span>
          <span className="font-semibold text-gray-800">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">You saved</span>
          <span className="font-semibold text-[#C2185B]">
            -{formatCurrency(savings)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Delivery charges</span>
          {deliveryFee === 0 ? (
            <span className="font-semibold text-[#C2185B]">
              FREE
            </span>
          ) : (
            <span className="font-semibold">
              {formatCurrency(deliveryFee)}
            </span>
          )}
        </div>
      </div>

      <div className="my-6 border-t border-dashed border-gray-200" />

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-extrabold text-[#171717]">
            Total Amount
          </p>
          <p className="mt-1 text-[10px] text-gray-400">
            Inclusive of applicable charges
          </p>
        </div>

        <p className="text-2xl font-black text-[#7F1D1D]">
          {formatCurrency(total)}
        </p>
      </div>

      <button
        onClick={onCheckout}
        disabled={itemCount === 0}
        className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#C2185B] px-5 py-4 text-sm font-bold text-white shadow-[0px_5px_15px_rgba(194,24,91,0.2)] transition duration-300 hover:bg-[#7F1D1D] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
      >
        Proceed to Checkout
        <ArrowRight size={17} />
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-semibold text-gray-400">
        <LockKeyhole size={13} />
        SECURE CHECKOUT
      </div>

      {/* Store benefits */}
      <div className="mt-7 space-y-4 border-t border-gray-100 pt-6">
        {perks.map((perk) => {
          const Icon = perkIcons[perk.icon];

          return (
            <div key={perk.id} className="flex items-center gap-3">
              {Icon && (
                <div className="rounded-lg bg-[#faf0f4] p-2 text-[#C2185B]">
                  <Icon size={17} />
                </div>
              )}

              <div>
                <p className="text-xs font-bold text-gray-800">
                  {perk.title}
                </p>
                <p className="mt-0.5 text-[10px] text-gray-400">
                  {perk.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-[10px] leading-5 text-gray-400">
        {deliveryMessage}
      </p>
    </aside>
  );
};

export default OrderSummary;