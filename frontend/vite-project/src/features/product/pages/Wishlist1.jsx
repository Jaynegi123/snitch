import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Heart, ArrowRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router";
import { useproduct } from "../hook/useproduct";
import { removelikeproduct } from "../state/productslice";

function Wishlist() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { handlegetproducts } = useproduct();

  const likeproduct = useSelector((state) => state.product?.likeproduct) || [];
  const allProducts = useSelector((state) => state.product?.products) || [];

  useEffect(() => {
    if (!allProducts || allProducts.length === 0) {
      handlegetproducts();
    }
  }, []);

  const getImageUrl = (img) => {
    if (!img) return null;
    if (typeof img === "string") return img;
    if (typeof img === "object" && img.url) return img.url;
    return null;
  };

  const getPriceAmount = (p) => {
    if (p === null || p === undefined) return null;
    if (typeof p === "number") return p;
    if (typeof p === "object" && p.amount !== undefined) return p.amount;
    return Number(p) || null;
  };

  const handleRemove = (productId, variantId) => {
    dispatch(removelikeproduct({ productId, variantId }));
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-10 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-rose-100 p-3">
                <Heart
                  size={23}
                  className="text-rose-500"
                  fill="currentColor"
                />
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-stone-800">
                My Wishlist
              </h1>
            </div>

            <p className="mt-2 text-sm text-stone-500">
              Your favourite finds, all in one place.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white px-5 py-3">
            <p className="text-xs text-stone-400">Saved items</p>
            <p className="mt-1 text-2xl font-semibold text-stone-800">
              {likeproduct.length}
            </p>
          </div>
        </div>

        {/* Empty Wishlist */}
        {likeproduct.length === 0 ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-stone-200 bg-white px-5 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-rose-50">
              <Heart size={36} className="text-rose-400" />
            </div>

            <h2 className="text-xl font-semibold text-stone-800">
              Your wishlist is empty
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
              You haven't saved anything yet. Explore our collection and find
              something you love.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700 cursor-pointer"
            >
              <ShoppingBag size={17} />
              Explore Products
            </button>
          </div>
        ) : (
          /* Wishlist Products */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {likeproduct.map((item, index) => {
              const productId =
                item.productId && typeof item.productId === "object"
                  ? item.productId._id
                  : item.productId || item;

              const product =
                item.productId && typeof item.productId === "object"
                  ? item.productId
                  : allProducts.find(
                      (p) => String(p._id) === String(productId),
                    );

              if (!product) {
                return null;
              }

              const variant =
                product.varient?.find(
                  (v) =>
                    String(v._id) ===
                    String(item.variantId || item.varientId),
                ) || product.varient?.[0];

              const image =
                getImageUrl(variant?.images?.[0]) ||
                getImageUrl(product.images?.[0]) ||
                getImageUrl(product.image);

              const title = product.title || product.name || "Untitled Product";

              const variantLabel = variant?.attribute
                ? typeof variant.attribute === "object"
                  ? Object.values(variant.attribute).join(" / ")
                  : String(variant.attribute)
                : variant?.color || variant?.name || "Default";

              const price =
                getPriceAmount(variant?.price) ??
                getPriceAmount(product.price) ??
                0;

              return (
                <div
                  key={item._id || `${productId}-${index}`}
                  className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product Image */}
                  <div className="relative h-64 overflow-hidden bg-stone-100">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-stone-400">
                        No image available
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRemove(product._id, item.variantId)}
                      aria-label="Remove from wishlist"
                      title="Remove from wishlist"
                      className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm hover:bg-rose-50 transition cursor-pointer"
                    >
                      <Heart
                        size={18}
                        className="text-rose-500"
                        fill="currentColor"
                      />
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-4">
                    <h2 className="truncate text-base font-semibold text-stone-800">
                      {title}
                    </h2>

                    <p className="mt-1 text-xs text-stone-400">
                      Variant: {variantLabel}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <p className="text-lg font-semibold text-stone-900">
                        ₹{Number(price).toLocaleString("en-IN")}
                      </p>

                      <button
                        onClick={() => navigate(`/product/${product._id}`)}
                        className="flex items-center gap-2 rounded-lg bg-stone-100 px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-900 hover:text-white cursor-pointer"
                      >
                        View
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
