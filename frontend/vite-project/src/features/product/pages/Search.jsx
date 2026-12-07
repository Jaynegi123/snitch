import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Search as SearchIcon, ArrowRight } from "lucide-react";
import { useproduct } from "../hook/useproduct";

function Search() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const { handlesearchproduct } = useproduct();

  // In app.store.js, the key is "product", NOT "products"
  const searchresult = useSelector((state) => state.product?.searchresult) || [];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    handlesearchproduct(query.trim());
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-12 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-4xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-stone-800">
            Search Products
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Search our collection by product name
          </p>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="relative mx-auto flex items-center rounded-2xl border border-stone-200 bg-white p-2 shadow-sm transition focus-within:border-[#C9A96E] focus-within:ring-4 focus-within:ring-[#C9A96E]/15"
        >
          <div className="pl-3 pr-2 text-stone-400">
            <SearchIcon size={20} />
          </div>

          <input
            type="text"
            value={query}
            autoFocus
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for shirts, pants, jackets…"
            aria-label="Search products"
            className="w-full bg-transparent px-2 py-2.5 text-base text-stone-800 placeholder:text-stone-400 focus:outline-none"
          />

          <button
            type="submit"
            className="ml-2 rounded-xl bg-stone-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-stone-700 cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Search Results */}
        <div className="mt-10">
          {searchresult.length > 0 ? (
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-wider text-stone-400">
                Found {searchresult.length} {searchresult.length === 1 ? "Product" : "Products"}
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {searchresult.map((product, idx) => {
                  const pId = product.productId || product._id;
                  const vId = product.variantId;
                  const targetUrl = vId
                    ? `/product/${pId}?variant=${vId}`
                    : `/product/${pId}`;

                  const img =
                    product.image ||
                    product.images?.[0]?.url ||
                    product.images?.[0] ||
                    product.varient?.[0]?.images?.[0]?.url;

                  const price =
                    product.price?.amount ??
                    product.price ??
                    product.varient?.[0]?.price?.amount ??
                    0;

                  const color = product.attribute?.color;
                  const size = product.attribute?.size;

                  return (
                    <div
                      key={vId ? `${pId}-${vId}` : product._id || idx}
                      onClick={() => navigate(targetUrl)}
                      className="group cursor-pointer overflow-hidden rounded-xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="relative aspect-square overflow-hidden bg-stone-100">
                        {img ? (
                          <img
                            src={img}
                            alt={product.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-stone-400">
                            No image
                          </div>
                        )}
                        {color && (
                          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-stone-700 shadow-sm backdrop-blur-xs">
                            {color}
                          </span>
                        )}
                      </div>

                      <div className="p-3">
                        <h3 className="truncate text-sm font-semibold text-stone-800">
                          {product.title}
                        </h3>

                        <div className="mt-1 flex items-center gap-1.5 text-xs text-stone-400">
                          {color && <span className="capitalize">{color}</span>}
                          {color && size && <span>•</span>}
                          {size && <span className="uppercase">Size {size}</span>}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="text-sm font-semibold text-stone-900">
                            ₹{Number(price).toLocaleString("en-IN")}
                          </span>
                          <span className="flex items-center text-xs font-medium text-[#B8943F]">
                            View <ArrowRight size={12} className="ml-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            query.trim() && (
              <div className="py-12 text-center text-sm text-stone-400">
                No products found for "{query}".
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;
