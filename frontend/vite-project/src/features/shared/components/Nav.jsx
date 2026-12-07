import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router";
import { Search, ShoppingBag, Heart, User, X } from "lucide-react";

// Edit these to match your app's routes
const links = [
  { to: "/", label: "Home" },
];

function Navbar() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items) || [];
  const likedItems = useSelector((state) => state.product?.likeproduct) || [];

  const [query, setQuery] = useState("");
  const [mobileSearch, setMobileSearch] = useState(false);

  const cartCount = cartItems.reduce((t, i) => t + (i.quantity || 0), 0);
  const likeCount = likedItems.length;
  const displayName = user?.fullname || user?.name || user?.email || "";
  const initial = displayName.charAt(0).toUpperCase();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
    } else {
      navigate("/search");
    }
    setMobileSearch(false);
  };

  const searchForm = (
    <div
      onClick={() => navigate("/search")}
      role="search"
      className="relative w-full cursor-pointer"
    >
      <Search
        size={16}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
      />
      <input
        type="search"
        value={query}
        readOnly
        onFocus={() => navigate("/search")}
        placeholder="Search for shirts, pants, jackets…"
        aria-label="Search products"
        className="w-full cursor-pointer rounded-full border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-800 placeholder:text-stone-400 transition hover:bg-white focus:border-[#C9A96E] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#C9A96E]/15"
      />
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-8 lg:gap-8 lg:px-12">
        {/* Brand */}
        <Link
          to="/"
          className="shrink-0 text-xl font-semibold tracking-[0.2em] text-[#B8943F] transition-opacity hover:opacity-80"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Snitch.
        </Link>

        {/* Links (desktop) */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-stone-900"
                    : "text-stone-500 hover:text-stone-900"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {user?.role === "seller" && (
            <NavLink
              to="/seller/dashboard"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-stone-900 font-semibold"
                    : "text-stone-500 hover:text-stone-900"
                }`
              }
            >
              Seller Dashboard
            </NavLink>
          )}
        </nav>

        {/* Search (desktop) */}
        <div className="mx-auto hidden w-full max-w-xl md:block">
          {searchForm}
        </div>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-2 sm:gap-3 md:ml-0">
          {/* Add Product Button for Seller */}
          {user?.role === "seller" && (
            <button
              type="button"
              onClick={() => navigate("/seller/create-product")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1B17] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#333029] active:scale-95 cursor-pointer"
            >
              + Add Product
            </button>
          )}

          {/* Search toggle (mobile) */}
          <button
            type="button"
            onClick={() => navigate("/search")}
            aria-label="Search products"
            className="rounded-full p-2.5 text-stone-600 transition hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] md:hidden cursor-pointer"
          >
            <Search size={20} />
          </button>

          {/* Like + Cart (small gap between them) */}
          <div className="flex items-center gap-1.5">
            {/* Like */}
            <button
              type="button"
              onClick={() => navigate("/wishlist")}
              aria-label={`Liked items, ${likeCount}`}
              className="group relative rounded-full p-2.5 text-stone-600 transition hover:bg-rose-50 hover:text-rose-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] cursor-pointer"
            >
              <Heart
                size={21}
                className="transition-transform group-hover:scale-110"
              />
              {likeCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-400 px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-white">
                  {likeCount > 99 ? "99+" : likeCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              className="relative rounded-full p-2.5 text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C9A96E] px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* User */}
          {user ? (
            user.role === "seller" ? (
              <div
                onClick={() => navigate("/seller/dashboard")}
                className="ml-1 flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 transition hover:border-[#C9A96E] hover:bg-white"
                title="Go to Seller Dashboard"
              >
                <div className="leading-tight text-right">
                  <p className="text-sm font-semibold tracking-wide text-stone-900">
                    {displayName}
                  </p>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#B8943F]">
                    Seller Dashboard
                  </p>
                </div>
              </div>
            ) : (
              <div className="ml-1 flex items-center gap-2.5 rounded-full bg-stone-100 py-1 pl-1 pr-1 sm:pr-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A96E]/20 text-sm font-semibold text-[#8a6d2b]">
                  {initial}
                </span>
                <div className="hidden leading-tight sm:block">
                  <p className="text-[11px] text-stone-400">Welcome back</p>
                  <p className="max-w-[130px] truncate text-sm font-semibold text-stone-800">
                    {displayName}
                  </p>
                </div>
              </div>
            )
          ) : (
            <Link
              to="/login"
              className="ml-1 inline-flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-[#C9A96E] hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <User size={16} />
              <span className="hidden sm:inline">Sign in</span>
            </Link>
          )}
        </div>
      </div>

      {/* Search (mobile dropdown) */}
      {mobileSearch && (
        <div className="border-t border-stone-100 bg-white px-4 py-3 md:hidden">
          {searchForm}
        </div>
      )}
    </header>
  );
}

export default Navbar;
