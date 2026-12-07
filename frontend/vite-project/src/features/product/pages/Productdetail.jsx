import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Heart,
} from "lucide-react";
import { useproduct } from "../hook/useproduct";
import { usecart } from "../../cart/hook/usecart.js";

const LIKED_KEY = "liked_products"; // same key as the Home page

// ---------- helpers ----------

// Compare keys and values without caring about case or extra spaces
const norm = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase();

const toAmount = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

// Accepts strings or { url, secure_url, alt } objects
const normalizeImages = (list, fallbackAlt) =>
  Array.isArray(list)
    ? list
        .map((img) => {
          if (typeof img === "string") {
            return { url: img, alt: fallbackAlt };
          }

          if (img && typeof img === "object") {
            return {
              url: img.url || img.secure_url || "",
              alt: img.alt || fallbackAlt,
            };
          }

          return null;
        })
        .filter((img) => img?.url)
    : [];

// { color: 'Green', size: 'M' } -> { color: { label: 'color', value: 'Green' }, size: {...} }
const readAttributes = (attribute) => {
  if (!attribute) return {};

  const entries =
    attribute instanceof Map
      ? [...attribute.entries()]
      : Object.entries(attribute);

  const result = {};

  for (const [key, value] of entries) {
    const normalizedKey = norm(key);
    const cleanValue = String(value ?? "").trim();

    if (normalizedKey && cleanValue) {
      result[normalizedKey] = {
        label: String(key).trim(),
        value: cleanValue,
      };
    }
  }

  return result;
};

const getBasePrice = (product) => {
  const raw = product?.price;

  if (raw === null || raw === undefined || raw === "") {
    return { amount: null, currency: "INR" };
  }

  if (typeof raw === "object") {
    return {
      amount: toAmount(raw.amount),
      currency: raw.currency || "INR",
    };
  }

  return { amount: toAmount(raw), currency: "INR" };
};

const normalizeVariants = (rawVariants, altText) =>
  (Array.isArray(rawVariants) ? rawVariants : []).map((variant, index) => ({
    id: variant?._id || `variant-${index}`,
    attrs: readAttributes(variant?.attribute),
    images: normalizeImages(variant?.images, altText),
    stock: Number(variant?.stock) || 0,
    price: variant?.price,
  }));

// One group per attribute name, with every value found across the variants
const buildAttributeGroups = (variants) => {
  const groups = new Map();

  variants.forEach((variant) => {
    Object.entries(variant.attrs).forEach(([key, { label, value }]) => {
      if (!groups.has(key)) {
        groups.set(key, { key, label, values: new Map() });
      }

      const group = groups.get(key);

      if (!group.values.has(norm(value))) {
        group.values.set(norm(value), value);
      }
    });
  });

  return [...groups.values()].map((group) => ({
    key: group.key,
    label: group.label,
    options: [...group.values.entries()].map(([id, label]) => ({
      id,
      label,
    })),
  }));
};

// selection looks like { color: 'green', size: 'm' }
const variantMatches = (variant, selection) =>
  Object.entries(selection).every(
    ([key, valueId]) => norm(variant.attrs[key]?.value) === valueId,
  );

// Use the variant's price, and the main product's price for anything missing
const resolvePrice = (variant, basePrice) => ({
  amount: toAmount(variant?.price?.amount) ?? basePrice.amount,
  currency: variant?.price?.currency || basePrice.currency,
});

const formatPrice = ({ amount, currency, from }) => {
  if (amount === null || amount === undefined) return "Price unavailable";

  return `${from ? "From " : ""}${currency} ${amount.toLocaleString("en-IN")}`;
};

// ---------- component ----------

function Productdetail() {
  const { productId } = useParams();
  const { handleproductbyId, handlegetlikeproduct } = useproduct();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const likeproduct = useSelector((state) => state.product?.likeproduct) || [];

  useEffect(() => {
    if (user?.role === "seller" && productId) {
      navigate(`/seller/product/${productId}`, { replace: true });
    }
  }, [user, productId, navigate]);

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selection, setSelection] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Keep LIKED_KEY synced for pages like Home that read from localStorage
  useEffect(() => {
    try {
      const ids = [
        ...new Set(
          likeproduct
            .map((item) =>
              String(item.productId?._id || item.productId || item || ""),
            )
            .filter(Boolean),
        ),
      ];
      localStorage.setItem(LIKED_KEY, JSON.stringify(ids));
    } catch (e) {
      console.error("Could not save likes", e);
    }
  }, [likeproduct]);

  const { handleaddItem } = usecart();

  // Fetch the selected product from the backend
  useEffect(() => {
    if (!productId) {
      setError("Product ID is missing.");
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setSelectedImage(0);
        setSelection({});

        const response = await handleproductbyId(productId);

        // Supports a direct object or a typical Axios response
        const payload = response?.data ?? response;
        const fetchedProduct =
          payload?.product ?? payload?.data?.product ?? payload;

        if (!fetchedProduct || !fetchedProduct._id) {
          throw new Error("Product not found. Please check the product API.");
        }

        if (isMounted) {
          setProduct(fetchedProduct);
          const params = new URLSearchParams(window.location.search);
          const vId = params.get("variant");
          if (vId && fetchedProduct.varient) {
            const foundV = fetchedProduct.varient.find(
              (v) => String(v._id) === String(vId),
            );
            if (foundV && foundV.attribute) {
              const attrs =
                foundV.attribute instanceof Map
                  ? Object.fromEntries(foundV.attribute)
                  : foundV.attribute;
              const pre = {};
              for (const [k, val] of Object.entries(attrs)) {
                pre[k.toLowerCase()] = String(val).trim().toLowerCase();
              }
              setSelection(pre);
            }
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err?.response?.data?.message ||
              err?.message ||
              "Unable to load product details.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  // ----- variant data (all of this is safe while product is still null) -----

  const altText = product?.title || "Product image";
  const productImages = normalizeImages(product?.images, altText);
  const basePrice = getBasePrice(product);

  const variants = normalizeVariants(product?.varient, altText);
  const attributeGroups = buildAttributeGroups(variants);

  const selectionCount = Object.keys(selection).length;
  const allGroupsChosen =
    attributeGroups.length > 0 &&
    attributeGroups.every((group) => selection[group.key]);

  // Variants that agree with everything the buyer has picked so far
  const matches =
    selectionCount > 0
      ? variants.filter((variant) => variantMatches(variant, selection))
      : [];

  // The buyer has narrowed it down to one variant
  const selectedVariant =
    matches.length === 1 || (matches.length > 1 && allGroupsChosen)
      ? matches[0]
      : null;

  // Once a variant is found, show all of its options as selected
  const activeSelection = selectedVariant
    ? Object.fromEntries(
        Object.entries(selectedVariant.attrs).map(([key, attr]) => [
          key,
          norm(attr.value),
        ]),
      )
    : selection;

  const missingGroups = attributeGroups.filter(
    (group) => !activeSelection[group.key],
  );

  // Gallery: variant images when it has any, otherwise the main product images
  const previewVariant =
    selectedVariant ??
    matches.find((variant) => variant.images.length > 0) ??
    null;

  const images =
    previewVariant && previewVariant.images.length > 0
      ? previewVariant.images
      : productImages;

  const activeIndex =
    images.length > 0 && selectedImage < images.length ? selectedImage : 0;

  const activeImage = images[activeIndex];

  // Price: variant price, main product price for anything missing
  let priceInfo = { ...basePrice, from: false };

  if (selectedVariant) {
    priceInfo = { ...resolvePrice(selectedVariant, basePrice), from: false };
  } else if (matches.length > 1) {
    const prices = matches
      .map((variant) => resolvePrice(variant, basePrice))
      .filter((price) => price.amount !== null);

    if (prices.length > 0) {
      const lowest = prices.reduce((a, b) => (b.amount < a.amount ? b : a));

      priceInfo = {
        ...lowest,
        from: new Set(prices.map((price) => price.amount)).size > 1,
      };
    }
  }

  const stock = selectedVariant?.stock ?? 0;
  const stockLabel = !selectedVariant
    ? ""
    : stock <= 0
      ? "Out of stock"
      : stock <= 5
        ? `Only ${stock} left`
        : "In stock";

  // Can this option be combined with the other options currently picked?
  const isCompatible = (groupKey, optionId) => {
    const others = { ...activeSelection };
    delete others[groupKey];

    return variants.some(
      (variant) =>
        variantMatches(variant, others) &&
        norm(variant.attrs[groupKey]?.value) === optionId,
    );
  };

  const handleSelectOption = (groupKey, optionId) => {
    setSelectedImage(0);

    // Clicking the selected option again removes it
    if (activeSelection[groupKey] === optionId) {
      const next = { ...activeSelection };
      delete next[groupKey];
      setSelection(next);
      return;
    }

    const next = { ...activeSelection, [groupKey]: optionId };

    // If the new pick conflicts with the others, keep only the new pick
    setSelection(
      variants.some((variant) => variantMatches(variant, next))
        ? next
        : { [groupKey]: optionId },
    );
  };

  const handleClearSelection = () => {
    setSelection({});
    setSelectedImage(0);
  };

  const handlePrevImage = () => {
    if (images.length === 0) return;

    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    if (images.length === 0) return;

    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  // The current active/selected variant
  const activeVariant =
    selectedVariant ||
    matches[0] ||
    previewVariant ||
    variants[0];

  const currentVariantId =
    activeVariant?.id ||
    activeVariant?._id ||
    product?.varient?.[0]?._id;

  // Like / unlike this specific variant
  const isLiked = Boolean(
    product &&
      currentVariantId &&
      likeproduct.some((item) => {
        const itemPid = String(item.productId?._id || item.productId || "");
        const itemVid = String(item.variantId || item.varientId || "");
        return (
          itemPid === String(product._id) &&
          itemVid === String(currentVariantId)
        );
      }),
  );

  const handleToggleLike = async () => {
    if (!product) return;

    if (!currentVariantId) {
      console.warn("Cannot like: no variant available for this product");
      return;
    }

    try {
      await handlegetlikeproduct(product._id, currentVariantId);
    } catch (err) {
      console.error("Failed to toggle like on variant:", err);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F7F3]">
        <p className="text-lg text-stone-600">Loading product details...</p>
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#F8F7F3] px-4">
        <h1 className="text-2xl font-semibold text-stone-800">
          Unable to load product
        </h1>

        <p className="text-center text-stone-600">
          {error || "Product not found."}
        </p>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-md bg-stone-900 px-5 py-3 text-white hover:bg-stone-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  const title = product.title || "Untitled Product";

  const detailsText = product.description || "No description available.";

  return (
    <div className="min-h-screen w-full bg-[#F8F7F3] text-[#1E1D19] selection:bg-[#E2DACB] py-8 sm:py-14 px-4 sm:px-8 lg:px-12 flex items-center justify-center">
      <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');

                .font-editorial {
                    font-family: 'Playfair Display', Georgia, serif;
                }

                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }

                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }

                @keyframes heartPop {
                    0%   { transform: scale(0.6); }
                    60%  { transform: scale(1.3); }
                    100% { transform: scale(1); }
                }

                .heart-pop {
                    animation: heartPop 0.3s ease-out;
                }
            `}</style>

      <div className="w-full max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Product Image Gallery */}
          <div className="lg:col-span-7 flex gap-3 sm:gap-4 items-start">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex flex-col gap-2 sm:gap-2.5 max-h-[520px] sm:max-h-[580px] overflow-y-auto no-scrollbar shrink-0 pr-0.5">
                {images.map((img, idx) => (
                  <button
                    key={`${img.url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`Select product image ${idx + 1}`}
                    aria-pressed={activeIndex === idx}
                    className={`relative w-[54px] sm:w-[64px] aspect-[3/4] overflow-hidden rounded-[2px] transition duration-200 cursor-pointer ${
                      activeIndex === idx
                        ? "ring-1 sm:ring-2 ring-[#1D1B17] ring-offset-1 ring-offset-[#F8F7F3] opacity-100"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image */}
            <div className="relative flex-1 min-w-0 overflow-hidden rounded-[2px] bg-[#EAE6DD] shadow-sm group">
              {activeImage ? (
                <img
                  src={activeImage.url}
                  alt={activeImage.alt}
                  className="aspect-[3/4] sm:aspect-[4/5] w-full object-cover transition duration-300"
                />
              ) : (
                <div className="aspect-[3/4] sm:aspect-[4/5] w-full flex items-center justify-center text-stone-500">
                  No product image available
                </div>
              )}

              {/* Like button */}
              <button
                type="button"
                onClick={handleToggleLike}
                aria-label={
                  isLiked ? "Remove from liked items" : "Add to liked items"
                }
                aria-pressed={isLiked}
                className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition duration-200 hover:scale-110 active:scale-90 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                  isLiked
                    ? "bg-rose-50 text-rose-500"
                    : "bg-white/90 text-stone-600 hover:text-rose-500"
                }`}
              >
                <Heart
                  size={19}
                  strokeWidth={2}
                  fill={isLiked ? "currentColor" : "none"}
                  className={isLiked ? "heart-pop" : ""}
                />
              </button>

              {/* Previous Image */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white text-[#292824] flex items-center justify-center rounded shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              {/* Next Image */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white text-[#292824] flex items-center justify-center rounded shadow-sm cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 flex flex-col pt-1 lg:pt-3">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.25rem] font-normal leading-[1.12] tracking-tight text-[#1D1B17]">
              {title}
            </h1>

            {/* Price (changes with the selected variant) */}
            <div className="mt-4 sm:mt-5 text-base font-medium tracking-wide text-[#33312C]">
              {formatPrice(priceInfo)}
            </div>

            {/* Variant options */}
            {attributeGroups.length > 0 && (
              <div className="mt-8 space-y-5 border-t border-[#E6E1D6] pt-6">
                {attributeGroups.map((group) => {
                  const activeId = activeSelection[group.key];
                  const activeLabel = group.options.find(
                    (option) => option.id === activeId,
                  )?.label;

                  return (
                    <div key={group.key} role="group" aria-label={group.label}>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C877C]">
                        {group.label}

                        {activeLabel && (
                          <span className="ml-2 normal-case tracking-normal text-[#1D1B17]">
                            {activeLabel}
                          </span>
                        )}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {group.options.map((option) => {
                          const isActive = activeId === option.id;
                          const compatible = isCompatible(group.key, option.id);

                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                handleSelectOption(group.key, option.id)
                              }
                              aria-pressed={isActive}
                              title={
                                compatible
                                  ? option.label
                                  : `${option.label} (not available with your current selection)`
                              }
                              className={`min-w-[44px] rounded-[2px] border px-3.5 py-2 text-xs font-medium uppercase tracking-wider transition cursor-pointer ${
                                isActive
                                  ? "border-[#1D1B17] bg-[#1D1B17] text-white"
                                  : "border-[#CEC8BB] bg-transparent text-[#1D1B17] hover:border-[#1D1B17]"
                              } ${compatible ? "" : "opacity-40"}`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {selectionCount > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <p
                      className={`text-xs ${
                        selectedVariant && stock <= 0
                          ? "text-red-700"
                          : "text-[#6E6A61]"
                      }`}
                    >
                      {selectedVariant
                        ? stockLabel
                        : `Select ${missingGroups
                            .map((group) => group.label)
                            .join(", ")}`}
                    </p>

                    <button
                      type="button"
                      onClick={handleClearSelection}
                      className="text-[10px] font-semibold uppercase tracking-wider text-[#6E6452] hover:text-[#1D1B17]"
                    >
                      Clear selection
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Description */}
            <div className="mt-8 border-t border-[#E6E1D6] pt-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C877C]">
                THE DETAILS
              </h2>

              <p className="mt-2 text-sm sm:text-base text-[#38352F] leading-relaxed">
                {detailsText}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!selectedVariant) return;
                  console.log("productId:", product._id);
                  console.log("varientId:", selectedVariant.id);
                  handleaddItem({
                    productId: product._id,
                    varientId: selectedVariant.id,
                  });
                }}
                className="w-full bg-[#181715] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white rounded-[2px] cursor-pointer hover:bg-black"
              >
                ADD TO CART
              </button>

              <button
                type="button"
                disabled
                title="Connect your checkout functionality to enable this button"
                className="w-full border border-[#CEC8BB] bg-transparent py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#181715] rounded-[2px] opacity-70 cursor-not-allowed"
              >
                BUY NOW
              </button>
            </div>

            {/* Shipping, Returns and Authenticity */}
            <div className="mt-8 grid grid-cols-3 gap-2 border-t border-[#E6E1D6] pt-6 text-center">
              <div className="flex flex-col items-center">
                <Truck className="h-4 w-4 text-[#5F5B52] mb-1.5 stroke-[1.4]" />

                <span className="text-[10px] font-bold tracking-wider text-[#24221D] uppercase">
                  SHIPPING
                </span>

                <span className="mt-1 text-[9px] text-[#7A7569] uppercase">
                  Shipping details
                </span>
              </div>

              <div className="flex flex-col items-center border-x border-[#E6E1D6] px-1 sm:px-2">
                <RotateCcw className="h-4 w-4 text-[#5F5B52] mb-1.5 stroke-[1.4]" />

                <span className="text-[10px] font-bold tracking-wider text-[#24221D] uppercase">
                  RETURNS
                </span>

                <span className="mt-1 text-[9px] text-[#7A7569] uppercase">
                  Return policy
                </span>
              </div>

              <div className="flex flex-col items-center">
                <ShieldCheck className="h-4 w-4 text-[#5F5B52] mb-1.5 stroke-[1.4]" />

                <span className="text-[10px] font-bold tracking-wider text-[#24221D] uppercase">
                  AUTHENTIC
                </span>

                <span className="mt-1 text-[9px] text-[#7A7569] uppercase">
                  Product details
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Productdetail;
