import React, { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useproduct } from "../hook/useproduct";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  ArrowRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  Flame,
  Check,
  Star,
  Tag,
  ArrowUpRight,
  TrendingUp,
  Percent,
} from "lucide-react";

function Home() {
  const products = useSelector((state) => state.product.products) || [];
  const user = useSelector((state) => state.auth.user);
  const likeproduct = useSelector((state) => state.product?.likeproduct) || [];

  const { handlegetproducts, handlegetlikeproduct } = useproduct();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  useEffect(() => {
    handlegetproducts();
  }, []);

  const getProductPrice = (product) => {
    if (!product) return 0;
    if (typeof product.price === "number") return product.price;
    if (product.price && typeof product.price === "object") {
      return Number(product.price.amount) || 0;
    }
    return Number(product.price) || 0;
  };

  const getProductImage = (product) => {
    if (product?.images && product.images.length > 0) {
      const first = product.images[0];
      if (typeof first === "string") return first;
      if (
        first &&
        typeof first === "object" &&
        (first.url || first.secure_url)
      ) {
        return first.url || first.secure_url;
      }
    }
    if (product?.image) {
      if (typeof product.image === "string") return product.image;
      if (product.image.url) return product.image.url;
    }
    return "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80";
  };

  const isProductLiked = (product) => {
    if (!product?._id) return false;
    return likeproduct.some((item) => {
      const pId = String(item.productId?._id || item.productId || "");
      return pId === String(product._id);
    });
  };

  const handleToggleWishlist = async (e, product) => {
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }
    const variantId = product?.varient?.[0]?._id || product?.varient?.[0]?.id;
    if (product?._id && variantId) {
      try {
        await handlegetlikeproduct(product._id, variantId);
      } catch (err) {
        console.error("Failed to like product:", err);
      }
    } else {
      navigate(`/product/${product._id}`);
    }
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeTab === "shirts") {
      result = result.filter(
        (p) =>
          p.title?.toLowerCase().includes("shirt") ||
          p.description?.toLowerCase().includes("shirt"),
      );
    } else if (activeTab === "under1500") {
      result = result.filter((p) => getProductPrice(p) <= 1500);
    } else if (activeTab === "trending") {
      result = result.slice(0, 8);
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => getProductPrice(a) - getProductPrice(b));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => getProductPrice(b) - getProductPrice(a));
    } else if (sortBy === "name") {
      result.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    }

    return result;
  }, [products, activeTab, sortBy]);

  const handleCategoryClick = (categoryName) => {
    const el = document.getElementById("products-catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (categoryName.toLowerCase().includes("shirt")) {
      setActiveTab("shirts");
    } else {
      setActiveTab("all");
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText("SNITCH10");
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2500);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const categories = [
    {
      name: "Luxury Shirts",
      subtitle: "Casual & Formal Fits",
      count: "120+ Styles",
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Oversized Tees",
      subtitle: "240 GSM Heavyweight",
      count: "80+ Drops",
      image:
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Trousers & Pants",
      subtitle: "Relaxed & Pleated Pants",
      count: "65+ Fits",
      image:
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Luxe Linen",
      subtitle: "Breathable Summer Wear",
      count: "40+ Styles",
      image:
        "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Outerwear & Co-ords",
      subtitle: "Structured Shackets",
      count: "35+ Drops",
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1E1D19] selection:bg-[#EAE4D7] selection:text-[#181715]">
      {/* Editorial fonts injection */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        
        .font-cormorant {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-playfair {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* 1. TOP ANNOUNCEMENT MARQUEE BAR */}
      <div className="border-b border-[#EBE6DC] bg-[#F4EFE6] py-2 text-xs font-medium text-[#595347]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-[#B8943F] animate-pulse" />
            <span className="font-semibold uppercase tracking-wider text-[#2F2C24]">
              New Drop Alert:
            </span>
            <span className="hidden sm:inline">
              The Summer Minimalist Edit is Live
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <button
              onClick={handleCopyCode}
              className="group flex items-center gap-1.5 rounded-full border border-[#D8CEBC] bg-white/70 px-3 py-0.5 text-[#3D3A31] transition hover:border-[#B8943F] hover:bg-white cursor-pointer"
            >
              <Tag size={12} className="text-[#B8943F]" />
              <span>
                Use Code: <strong>SNITCH10</strong> for 10% OFF
              </span>
              {copiedCoupon && (
                <span className="ml-1 text-[10px] text-emerald-600 font-bold">
                  Copied!
                </span>
              )}
            </button>
            <span className="hidden lg:inline text-[#8C8474]">|</span>
            <span className="hidden lg:inline">
              Free Shipping On Orders Above ₹999
            </span>
          </div>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#ECE6DB] bg-gradient-to-b from-[#F9F7F2] via-[#F6F1E8] to-[#EFEAE0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DED6C4] bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-xs">
            <Sparkles size={14} className="text-[#B8943F]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#696150]">
              Snitch Official · Modern Menswear
            </span>
          </div>

          <h1 className="font-cormorant mt-6 text-4xl font-normal leading-[1.08] tracking-tight text-[#181714] sm:text-6xl lg:text-7xl">
            Unapologetically <br />
            <span className="italic text-[#96752C] font-light">
              Sophisticated.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#5F594D] sm:text-base lg:text-lg">
            Effortless silhouettes created for the modern man. Experience
            lightweight breathable fabrics, relaxed fits, and minimalist street
            luxury.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("products-catalog");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1A1916] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition duration-300 hover:bg-[#343029] hover:shadow-lg active:scale-95 cursor-pointer"
            >
              <ShoppingBag size={16} />
              <span>Explore Collection</span>
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={() => navigate("/search")}
              className="inline-flex items-center gap-2 rounded-full border border-[#CEC4B2] bg-white/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2E2A22] backdrop-blur-xs transition hover:border-[#1A1916] hover:bg-white cursor-pointer"
            >
              <span>Search Catalog</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Trust Micro-Metrics */}
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-[#DFD7C7] pt-8">
            <div>
              <p className="text-2xl font-bold tracking-tight text-[#1A1916] sm:text-3xl">
                1.2M+
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#797262]">
                Happy Customers
              </p>
            </div>
            <div className="border-x border-[#DFD7C7] px-4">
              <div className="flex items-center justify-center gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-[#1A1916] sm:text-3xl">
                  4.9
                </span>
                <Star size={18} className="fill-[#B8943F] text-[#B8943F]" />
              </div>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#797262]">
                Fabric Quality
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-[#1A1916] sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#797262]">
                Certified Cotton
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION / TRUST PILLARS */}
      <section className="border-b border-[#ECE6DB] bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex items-center gap-3.5 p-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F4EC] text-[#96752C]">
                <Truck size={22} strokeWidth={1.7} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222019]">
                  Express Delivery
                </h4>
                <p className="mt-0.5 text-xs text-[#756E5E]">
                  Free shipping on orders above ₹999
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F4EC] text-[#96752C]">
                <RotateCcw size={22} strokeWidth={1.7} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222019]">
                  7-Day Easy Returns
                </h4>
                <p className="mt-0.5 text-xs text-[#756E5E]">
                  Hassle-free exchange & pickups
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F4EC] text-[#96752C]">
                <ShieldCheck size={22} strokeWidth={1.7} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222019]">
                  Premium Fabrics
                </h4>
                <p className="mt-0.5 text-xs text-[#756E5E]">
                  100% Cotton & breathable linen
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F4EC] text-[#96752C]">
                <Check size={22} strokeWidth={1.7} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222019]">
                  COD & Safe Checkout
                </h4>
                <p className="mt-0.5 text-xs text-[#756E5E]">
                  Razorpay secured & cash on delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SHOP BY CATEGORY SECTION */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 border-b border-[#EBE4D5] pb-5 sm:flex-row">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#96752C]">
                Curated Categories
              </span>
              <h2 className="font-playfair mt-1 text-2xl font-normal text-[#1E1C17] sm:text-3xl">
                Shop By Essential Fits
              </h2>
            </div>

            <button
              onClick={() => navigate("/search")}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4A4538] transition hover:text-[#96752C] cursor-pointer"
            >
              <span>View All Categories</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 sm:gap-5">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => handleCategoryClick(cat.name)}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#E9E2D4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#42371F]/5"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#EFEBE1]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-3.5 text-white">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-amber-200">
                    {cat.subtitle}
                  </p>
                  <h3 className="mt-0.5 text-sm font-semibold tracking-wide text-white">
                    {cat.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-white/80">
                    <span>{cat.count}</span>
                    <span className="flex items-center gap-1 text-white transition-transform group-hover:translate-x-1">
                      Shop <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MAIN PRODUCTS CATALOG SECTION */}
      <section
        id="products-catalog"
        className="border-t border-[#ECE5D8] bg-[#F8F6F0] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Header & Controls */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Flame size={18} className="text-[#B8943F]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#96752C]">
                  Featured Wardrobe
                </span>
              </div>
              <h2 className="font-playfair mt-1.5 text-2xl font-normal text-[#1C1A15] sm:text-4xl">
                The Snitch Drops
              </h2>
              <p className="mt-1 text-xs text-[#716A5B] sm:text-sm">
                Explore hand-selected shirts, bottoms, and relaxed streetwear
                fits.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Tabs */}
              <div className="flex rounded-full border border-[#DED6C4] bg-white p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab("all")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    activeTab === "all"
                      ? "bg-[#1A1916] text-white shadow-xs"
                      : "text-[#635C4D] hover:text-[#1A1916]"
                  }`}
                >
                  All ({products.length})
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("shirts")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    activeTab === "shirts"
                      ? "bg-[#1A1916] text-white shadow-xs"
                      : "text-[#635C4D] hover:text-[#1A1916]"
                  }`}
                >
                  Shirts
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("trending")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    activeTab === "trending"
                      ? "bg-[#1A1916] text-white shadow-xs"
                      : "text-[#635C4D] hover:text-[#1A1916]"
                  }`}
                >
                  Trending
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("under1500")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    activeTab === "under1500"
                      ? "bg-[#1A1916] text-white shadow-xs"
                      : "text-[#635C4D] hover:text-[#1A1916]"
                  }`}
                >
                  Under ₹1,500
                </button>
              </div>

              {/* Sort selector */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="rounded-full border border-[#DED6C4] bg-white px-4 py-1.5 pr-8 text-xs font-medium text-[#464033] shadow-xs outline-none transition hover:border-[#B8943F] focus:border-[#B8943F] cursor-pointer"
                >
                  <option value="default">Sort: Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>

              {/* Add Product Button if Seller */}
              {user?.role === "seller" && (
                <button
                  type="button"
                  onClick={() => navigate("/seller/create-product")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#B8943F] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#96752C] active:scale-95 cursor-pointer"
                >
                  + Add Product
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#DDD5C5] bg-white/70 p-8 text-center">
              <ShoppingBag size={40} className="text-[#BDB4A1]" />
              <h3 className="mt-4 text-base font-semibold text-[#302D25]">
                No styles found in this filter
              </h3>
              <p className="mt-1 max-w-sm text-xs text-[#7B7465]">
                Try selecting "All" or explore other categories from the top.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("all");
                  setSortBy("default");
                }}
                className="mt-5 rounded-full bg-[#1A1916] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#38342C] cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5">
              {filteredProducts.map((product) => {
                const price = getProductPrice(product);
                const originalPrice = Math.round(price * 1.45);
                const liked = isProductLiked(product);
                const imageUrl = getProductImage(product);

                return (
                  <div
                    key={product._id}
                    onClick={() => {
                      if (user?.role === "seller") {
                        navigate(`/seller/product/${product._id}`);
                      } else {
                        navigate(`/product/${product._id}`);
                      }
                    }}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-[#ECE5D8] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5CAA7] hover:shadow-xl hover:shadow-[#2B2310]/5 cursor-pointer"
                  >
                    {/* Image Container with Badges */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEBE1]">
                      <img
                        src={imageUrl}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      {/* Top Badges */}
                      <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
                        <span className="rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1C1A14] shadow-xs backdrop-blur-xs">
                          New
                        </span>
                        {price > 0 && (
                          <span className="rounded-md bg-[#B8943F] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                            30% Off
                          </span>
                        )}
                      </div>

                      {/* Like Button */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleWishlist(e, product)}
                        aria-label={
                          liked ? "Remove from wishlist" : "Add to wishlist"
                        }
                        className={`absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition hover:scale-110 active:scale-95 cursor-pointer ${
                          liked
                            ? "bg-rose-50 text-rose-500"
                            : "bg-white/85 text-[#4A453A] hover:text-rose-500 hover:bg-white"
                        }`}
                      >
                        <Heart
                          size={17}
                          fill={liked ? "currentColor" : "none"}
                          strokeWidth={2}
                        />
                      </button>

                      {/* Hover Quick Action */}
                      <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <div className="flex items-center justify-center gap-1.5 rounded-lg bg-white/95 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1C1A15] shadow-md backdrop-blur-md hover:bg-black hover:text-white transition">
                          <ShoppingBag size={14} />
                          <span>View Product</span>
                        </div>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#96752C]">
                        Snitch Essentials
                      </p>

                      <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-[#1F1E19] group-hover:text-[#96752C] transition-colors">
                        {product.title}
                      </h3>

                      <p className="mt-1 line-clamp-1 text-xs text-[#7B7568]">
                        {product.description ||
                          "Premium fabric tailored to perfection."}
                      </p>

                      {/* Available Sizes Tag */}
                      <div className="mt-2.5 flex items-center gap-1 text-[10px] text-[#787161]">
                        <span className="font-medium text-[#464136]">
                          Sizes:
                        </span>
                        <span className="tracking-wider">
                          S · M · L · XL · XXL
                        </span>
                      </div>

                      {/* Price Section */}
                      <div className="mt-3 flex items-baseline gap-2 border-t border-[#F2ECE1] pt-2.5">
                        <span className="text-base font-bold text-[#1C1A15]">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: product.price?.currency || "INR",
                            maximumFractionDigits: 0,
                          }).format(price)}
                        </span>

                        {price > 0 && (
                          <span className="text-xs text-[#9B9382] line-through">
                            ₹{originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 6. EDITORIAL LOOKBOOK SPOTLIGHT BANNER ("THE SNITCH EDIT") */}
      <section className="border-t border-[#ECE5D8] bg-[#F3EDE2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#DFD6C4] bg-white shadow-xl">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              {/* Left Image */}
              <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[480px] lg:col-span-6 overflow-hidden bg-[#E2DACB]">
                <img
                  src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80"
                  alt="The Snitch Editorial"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent lg:hidden" />
              </div>

              {/* Right Content */}
              <div className="p-8 sm:p-12 lg:col-span-6 lg:p-16">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#96752C]">
                  Volume IV · The Editorial
                </span>

                <h2 className="font-playfair mt-3 text-3xl font-normal leading-tight text-[#1A1915] sm:text-4xl lg:text-5xl">
                  Luxe Minimalism, <br />
                  <span className="italic font-light">
                    Engineered for Everyday.
                  </span>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#5F594C] sm:text-base">
                  From sun-drenched brunch shirts to late-evening sharp
                  streetwear silhouettes. Every piece is cut from high-density
                  weave, pre-shrunk cotton designed to stay crisp all day.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById("products-catalog");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#181714] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#343028] cursor-pointer"
                  >
                    <span>Shop The Drop</span>
                    <ArrowRight size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/search")}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#332F26] hover:text-[#96752C] transition cursor-pointer"
                  >
                    <span>Browse All Drops</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS / #SNITCHFAM */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#96752C]">
              Social Proof & Style
            </span>
            <h2 className="font-playfair mt-1.5 text-2xl font-normal text-[#1A1915] sm:text-3xl">
              Loved By Over 1 Million Gentlemen
            </h2>
            <p className="mt-2 text-xs text-[#736C5D] sm:text-sm">
              Real reviews from verified buyers across India.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#EBE4D5] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-1 text-[#B8943F]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#413C31]">
                "The fabric quality of Snitch shirts is genuinely on par with
                luxury global brands. The collar stays structured even after 10
                washes."
              </p>
              <div className="mt-6 border-t border-[#F2EDE2] pt-4">
                <p className="text-xs font-bold text-[#1C1B17]">Kabir Verma</p>
                <p className="text-[11px] text-[#8C8474]">
                  Mumbai · Verified Buyer
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EBE4D5] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-1 text-[#B8943F]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#413C31]">
                "Finally a men's brand in India that gets modern fits right.
                Oversized tees drape cleanly without looking sloppy. 10/10."
              </p>
              <div className="mt-6 border-t border-[#F2EDE2] pt-4">
                <p className="text-xs font-bold text-[#1C1B17]">Arjun Mehta</p>
                <p className="text-[11px] text-[#8C8474]">
                  Bengaluru · Verified Buyer
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EBE4D5] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-1 text-[#B8943F]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#413C31]">
                "Delivery was completed within 48 hours to Delhi. The packaging
                was immaculate and customer service was quick with size swap."
              </p>
              <div className="mt-6 border-t border-[#F2EDE2] pt-4">
                <p className="text-xs font-bold text-[#1C1B17]">Rohan Nair</p>
                <p className="text-[11px] text-[#8C8474]">
                  New Delhi · Verified Buyer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER / SNITCH SQUAD */}
      <section className="border-t border-[#ECE5D8] bg-[#F5EFE4] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#96752C]">
            Exclusive Insider Access
          </span>
          <h2 className="font-playfair mt-2 text-3xl font-normal text-[#1A1915] sm:text-4xl">
            Join The Snitch Squad
          </h2>
          <p className="mt-2 text-sm text-[#666050]">
            Subscribe to get early access to weekly secret drops, VIP discounts
            & styling guides.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              aria-label="Email for newsletter"
              className="flex-1 rounded-full border border-[#D5CAA7] bg-white px-5 py-3.5 text-xs text-[#2B271F] placeholder:text-[#9B9382] outline-none transition focus:border-[#96752C] focus:ring-2 focus:ring-[#96752C]/20"
            />
            <button
              type="submit"
              className="rounded-full bg-[#1A1916] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-[#343028] active:scale-95 cursor-pointer"
            >
              Get 10% Off
            </button>
          </form>

          {subscribed && (
            <p className="mt-3 text-xs font-semibold text-emerald-700 animate-fade-in">
              🎉 Welcome to the Squad! Use code <strong>SNITCH10</strong> on
              your first order.
            </p>
          )}

          <p className="mt-4 text-[11px] text-[#8C8474]">
            By signing up, you agree to our Terms & Privacy Policy. Unsubscribe
            anytime.
          </p>
        </div>
      </section>

      {/* 9. LIGHT THEME FOOTER */}
      <footer className="border-t border-[#EAE3D4] bg-white py-12 text-[#565042] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            <div className="col-span-2">
              <span
                className="text-2xl font-semibold tracking-[0.2em] text-[#B8943F]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Snitch.
              </span>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#756E5E]">
                Encapsulating the essence of the modern generation. Designed in
                India, crafted with world-class fabrics, and made for those who
                demand distinction.
              </p>
              <div className="mt-6 flex items-center gap-3 text-xs font-medium text-[#383328]">
                <span>© 2026 SNITCH APPAREL LTD.</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1D17]">
                Shop Categories
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <button
                    onClick={() => handleCategoryClick("Shirts")}
                    className="hover:text-[#96752C] transition cursor-pointer"
                  >
                    Casual Shirts
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick("Oversized")}
                    className="hover:text-[#96752C] transition cursor-pointer"
                  >
                    Oversized T-Shirts
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick("Trousers")}
                    className="hover:text-[#96752C] transition cursor-pointer"
                  >
                    Korean Trousers
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick("Linen")}
                    className="hover:text-[#96752C] transition cursor-pointer"
                  >
                    Luxe Linen Series
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick("Outerwear")}
                    className="hover:text-[#96752C] transition cursor-pointer"
                  >
                    Co-ords & Shackets
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1D17]">
                Customer Care
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Track Your Order
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Returns & Exchanges
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Shipping & Delivery
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Size Guide
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Contact Support
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1D17]">
                The Brand
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    About Snitch
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Stores & Experience Centers
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Sustainability
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Careers at Snitch
                  </span>
                </li>
                <li>
                  <span className="hover:text-[#96752C] transition cursor-pointer">
                    Privacy & Terms
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F2EDE2] pt-8 text-xs text-[#918979] sm:flex-row">
            <p>
              Crafted for modern streetwear enthusiasts. 100% Genuine Products.
            </p>
            <div className="flex items-center gap-4 text-[11px] font-medium">
              <span>UPI</span>
              <span>•</span>
              <span>Cards</span>
              <span>•</span>
              <span>NetBanking</span>
              <span>•</span>
              <span>Cash on Delivery</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
