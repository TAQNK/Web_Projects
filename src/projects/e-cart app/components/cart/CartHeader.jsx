import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
} from "lucide-react";

const CartHeader = ({
  storeName,
  announcement,
  navLinks,
  itemCount,
  searchValue,
  onSearchChange,
}) => {
  return (
    <header className="w-full bg-white">
      <div className="bg-[#7F1D1D] px-4 py-2 text-center text-[10px] font-semibold tracking-[2px] text-white sm:text-xs">
        {announcement}
      </div>

      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-5 sm:px-8 lg:px-12">
        <button className="text-black md:hidden" aria-label="Open menu">
          <Menu size={23} />
        </button>

        <div className="flex items-center gap-1">
          <span className="text-2xl font-black tracking-[-1.5px] text-[#7F1D1D] sm:text-3xl">
            {storeName}
          </span>
          <span className="mb-3 h-2 w-2 rounded-full bg-[#C2185B]" />
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs font-semibold uppercase tracking-wider text-gray-600 transition hover:text-[#C2185B]"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden w-64 items-center gap-2 rounded-full border border-gray-200 bg-[#fafafa] px-4 py-2.5 lg:flex">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search in your cart..."
              className="w-full bg-transparent text-xs outline-none placeholder:text-gray-400"
            />
          </div>

          <button
            className="text-gray-700 transition hover:text-[#C2185B]"
            aria-label="Account"
          >
            <UserRound size={21} />
          </button>

          <button
            className="hidden text-gray-700 transition hover:text-[#C2185B] sm:block"
            aria-label="Wishlist"
          >
            <Heart size={21} />
          </button>

          <div className="relative text-[#C2185B]">
            <ShoppingBag size={23} />
            <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#7F1D1D] px-1 text-[9px] font-bold text-white">
              {itemCount}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div className="px-4 pb-4 lg:hidden">
        <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-[#fafafa] px-4 py-3">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search in your cart..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
      </div>
    </header>
  );
};

export default CartHeader;