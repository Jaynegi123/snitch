import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { usecart } from "../hook/usecart.js";
import { useRazorpay } from "react-razorpay";

/* ─── Design tokens ─── */
const tokens = {
  surface: "#fbf9f6",
  surfaceLow: "#f5f3f0",
  surfaceLowest: "#ffffff",
  surfaceHigh: "#eae8e5",
  surfaceHighest: "#e4e2df",
  onSurface: "#1b1c1a",
  secondary: "#7A6E63",
  muted: "#B5ADA3",
  primary: "#C9A96E",
  outlineVariant: "#d0c5b5",
};

/* ─── Helpers ─── */
const imageUrl = (img) => (typeof img === "string" ? img : img?.url);

// Backend now sends the matched variant as a single object in item.product.varient
const getVariantDetails = (item) => {
  const v = item.product?.varient;
  if (!v) return null;
  if (!Array.isArray(v)) return v;
  return v.find((x) => String(x._id) === String(item.varient)) || null;
};

const getDisplayImage = (product, variant) =>
  imageUrl(variant?.images?.[0]) || imageUrl(product?.images?.[0]) || null;

const formatCurrency = (amount, currency = "INR") =>
  `${currency} ${Number(amount || 0).toLocaleString("en-IN")}`;

const Cart = () => {
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items) || [];
  const totalPrice = useSelector((state) => state.cart.totalprice) || 0;
  const currency = useSelector((state) => state.cart.currency) || "INR";
  const user = useSelector((state) => state.auth?.user || state.user);
  const {
    handlegetcart,
    handleIncrement,
    handledrement,
    handlecreateorder,
    handlevarify,
  } = usecart();

  useEffect(() => {
    handlegetcart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── Payment (runs when Proceed to Checkout is clicked) ─── */
  // const handlePayment = () => {
  //   const options = {
  //     key: "YOUR_RAZORPAY_KEY",
  //     amount: 50000, // Amount in paise
  //     currency: "INR",
  //     name: "Test Company",
  //     description: "Test Transaction",
  //     order_id: "order_9A33XWu170gUtm", // Generate order_id on server
  //     handler: (response) => {
  //       console.log(response);
  //       alert("Payment Successful!");
  //     },
  //     prefill: {
  //       name: "John Doe",
  //       email: "john.doe@example.com",
  //       contact: "9999999999",
  //     },
  //     theme: {
  //       color: "#F37254",
  //     },
  //   };

  //   const razorpayInstance = new RazorpayConstructor(options);
  //   razorpayInstance.open();
  // };
  const { error, isLoading, Razorpay } = useRazorpay();

  const handlePayment = (order) => {
    console.log("checkout clicked", { isLoading, error, Razorpay });

    if (error) {
      console.error("Razorpay script failed to load:", error);
      return;
    }
    const RazorpayConstructor = Razorpay || window.Razorpay;
    if (!RazorpayConstructor) {
      console.warn("Razorpay is still loading, try again in a second");
      return;
    }

    const options = {
      key: "rzp_test_Tu6jbRojT8Hyxc", // your real TEST key id
      config_id: "config_TuFIiibs0FiiUY",
      amount: order.amount,
      currency: order.currency,
      name: "snitch",
      description: "Test Transaction",
      order_id: order.id, // must be created with the same key
      handler: async (response) => {
        const isvalid = await handlevarify(response);
        if (isvalid) {
          navigate(
            `/order/success?order_id=${response.razorpay_order_id}` +
              `&payment_id=${response.razorpay_payment_id}` +
              `&amount=${order.amount / 100}`,
          );
        }
      },
      prefill: {
        name: user?.fullname,
        email: user?.email,
        contact: user?.contact,
      },
      theme: { color: tokens.primary },
    };

    const razorpayInstance = new RazorpayConstructor(options);
    razorpayInstance.on("payment.failed", (res) => {
      console.error("payment failed:", res.error);
    });
    razorpayInstance.open();
  };

  async function handlecheckout() {
    const order = await handlecreateorder();
    console.log(order);
    if (order) {
      handlePayment(order);
    }
  }

  const callArgs = (item) => ({
    itemId: item._id,
    productId: item.product?._id,
    varientId:
      typeof item.varient === "object" ? item.varient?._id : item.varient,
  });

  const fonts = (
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
  );

  /* ─── Empty state ─── */
  if (!items.length) {
    return (
      <>
        {fonts}
        <div
          className="min-h-screen flex flex-col"
          style={{
            backgroundColor: tokens.surface,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <nav
            className="px-8 lg:px-16 xl:px-24 pt-10 pb-6 flex items-center justify-between"
            style={{ borderBottom: `1px solid ${tokens.surfaceHighest}` }}
          >
            <Link
              to="/"
              className="text-sm font-medium tracking-[0.35em] uppercase hover:opacity-80 transition-opacity"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: tokens.primary,
              }}
            >
              Snitch.
            </Link>
            <button
              onClick={() => navigate(-1)}
              className="text-[10px] uppercase tracking-[0.22em] font-medium transition-colors hover:opacity-70"
              style={{ color: tokens.secondary }}
            >
              Return to Archive
            </button>
          </nav>

          <div className="flex-1 flex flex-col items-center justify-center gap-6 pb-24 px-8">
            <p
              className="text-5xl md:text-6xl font-light leading-tight text-center"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: tokens.onSurface,
              }}
            >
              Your selection is empty.
            </p>
            <p
              className="text-[10px] uppercase tracking-[0.22em]"
              style={{ color: tokens.muted }}
            >
              Curate your collection
            </p>
            <Link
              to="/"
              className="mt-4 px-10 py-4 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300"
              style={{
                backgroundColor: tokens.onSurface,
                color: tokens.surface,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = tokens.primary;
                e.currentTarget.style.color = tokens.onSurface;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = tokens.onSurface;
                e.currentTarget.style.color = tokens.surface;
              }}
            >
              Explore the Archive
            </Link>
          </div>
        </div>
      </>
    );
  }

  /* ─── Main ─── */
  return (
    <>
      {fonts}
      <div
        className="min-h-screen pb-24 selection:bg-[#C9A96E]/30"
        style={{
          backgroundColor: tokens.surface,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24 pt-12 lg:pt-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            {/* ── LEFT: items ── */}
            <div className="w-full lg:w-[65%]">
              <div className="mb-10">
                <h1
                  className="font-light leading-[1.05] mb-2"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: tokens.onSurface,
                    fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  }}
                >
                  Your Selection
                </h1>
                <p
                  className="text-[10px] uppercase tracking-[0.24em] font-medium"
                  style={{ color: tokens.muted }}
                >
                  {items.length} {items.length === 1 ? "piece" : "pieces"}
                </p>
              </div>

              <div className="flex flex-col gap-6">
                {items.map((item) => {
                  const { product, price, _id: itemId } = item;
                  const variantDetail = getVariantDetails(item);
                  const img = getDisplayImage(product, variantDetail);
                  const displayPrice =
                    price ?? variantDetail?.price ?? product?.price;
                  const attributes = variantDetail?.attribute ?? {};
                  const stock = variantDetail?.stock;
                  const variantPrice = variantDetail?.price;
                  const atMax =
                    typeof stock === "number" && item.quantity >= stock;

                  return (
                    <div
                      key={itemId}
                      className="flex gap-6 md:gap-8 p-6 md:p-8 transition-all duration-300"
                      style={{ backgroundColor: tokens.surfaceLow }}
                    >
                      {/* Image */}
                      <div
                        className="flex-shrink-0 overflow-hidden"
                        style={{
                          width: "clamp(100px, 15vw, 160px)",
                          aspectRatio: "4/5",
                          backgroundColor: tokens.surfaceHighest,
                        }}
                      >
                        {img ? (
                          <img
                            src={img}
                            alt={product?.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full"
                            style={{ backgroundColor: tokens.surfaceHigh }}
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h2
                            className="font-light leading-tight mb-3"
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                              fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
                              color: tokens.onSurface,
                            }}
                          >
                            {product?.title}
                          </h2>

                          {/* Variant chips */}
                          {Object.keys(attributes).length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-3">
                              {Object.entries(attributes).map(([key, val]) => (
                                <span
                                  key={key}
                                  className="px-3 py-1 text-[9px] uppercase tracking-[0.18em] font-medium"
                                  style={{
                                    backgroundColor: tokens.primary,
                                    color: "#fff",
                                  }}
                                >
                                  {String(val)}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Price */}
                          <p
                            className="text-[11px] uppercase tracking-[0.2em] font-medium mb-1"
                            style={{ color: tokens.onSurface }}
                          >
                            {displayPrice
                              ? formatCurrency(
                                  displayPrice.amount,
                                  displayPrice.currency,
                                )
                              : "—"}
                          </p>

                          {/* Stock */}
                          {stock !== undefined && (
                            <p
                              className="text-[10px] uppercase tracking-[0.15em] mb-4"
                              style={{ color: tokens.muted }}
                            >
                              {stock > 0 ? `${stock} in stock` : "Out of stock"}
                            </p>
                          )}

                          {/* Price change notice (safe: both prices must exist) */}
                          {displayPrice &&
                            variantPrice &&
                            displayPrice.amount !== variantPrice.amount && (
                              <>
                                {displayPrice.amount > variantPrice.amount ? (
                                  <p className="text-[10px] uppercase tracking-[0.15em] mb-4 text-green-800 font-bold">
                                    Price dropped to{" "}
                                    {formatCurrency(
                                      variantPrice.amount,
                                      variantPrice.currency,
                                    )}
                                    . You save{" "}
                                    {Math.abs(
                                      variantPrice.amount - displayPrice.amount,
                                    )}
                                    .
                                  </p>
                                ) : (
                                  <p className="text-[10px] uppercase tracking-[0.15em] mb-4 text-red-600 font-bold">
                                    Price has increased by{" "}
                                    {Math.abs(
                                      variantPrice.amount - displayPrice.amount,
                                    )}
                                    .
                                  </p>
                                )}
                              </>
                            )}
                        </div>

                        {/* Quantity + Remove */}
                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <div
                            className="flex items-center"
                            style={{
                              border: `1px solid ${tokens.outlineVariant}`,
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handledrement(callArgs(item))}
                              disabled={item.quantity <= 1}
                              className="w-9 h-9 flex items-center justify-center text-sm font-light transition-colors hover:opacity-60 disabled:opacity-30 disabled:cursor-not-allowed"
                              style={{
                                color: tokens.onSurface,
                                borderRight: `1px solid ${tokens.outlineVariant}`,
                              }}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span
                              className="w-10 text-center text-[11px] tracking-[0.12em] font-medium select-none"
                              style={{ color: tokens.onSurface }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={atMax}
                              onClick={() => handleIncrement(callArgs(item))}
                              className="w-9 h-9 flex items-center justify-center text-sm font-light transition-colors hover:opacity-60 disabled:opacity-30 disabled:cursor-not-allowed"
                              style={{
                                color: tokens.onSurface,
                                borderLeft: `1px solid ${tokens.outlineVariant}`,
                              }}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className="text-[10px] uppercase tracking-[0.22em] font-medium transition-all duration-200 hover:underline hover:opacity-70"
                            style={{ color: tokens.muted }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Policy strip */}
              <div
                className="mt-10 pt-8 grid grid-cols-3 gap-4 text-[10px] uppercase tracking-[0.12em]"
                style={{
                  borderTop: `1px solid ${tokens.surfaceHighest}`,
                  color: tokens.muted,
                }}
              >
                <div>
                  <p
                    className="font-medium mb-1"
                    style={{ color: tokens.secondary }}
                  >
                    Shipping
                  </p>
                  <p>Complimentary over INR 15,000</p>
                </div>
                <div>
                  <p
                    className="font-medium mb-1"
                    style={{ color: tokens.secondary }}
                  >
                    Returns
                  </p>
                  <p>Within 14 days of delivery</p>
                </div>
                <div>
                  <p
                    className="font-medium mb-1"
                    style={{ color: tokens.secondary }}
                  >
                    Authenticity
                  </p>
                  <p>100% Guaranteed</p>
                </div>
              </div>
            </div>

            {/* ── RIGHT: summary ── */}
            <div className="w-full lg:w-[35%] lg:sticky lg:top-28">
              <div
                className="p-8"
                style={{
                  backgroundColor: tokens.surfaceLowest,
                  boxShadow: "0 20px 40px rgba(27,28,26,0.04)",
                }}
              >
                <h2
                  className="font-light mb-6"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.75rem",
                    color: tokens.onSurface,
                  }}
                >
                  The Total
                </h2>

                <div
                  className="mb-6"
                  style={{ height: 1, backgroundColor: tokens.surfaceHighest }}
                />

                <div className="flex flex-col gap-4 mb-6">
                  <div className="flex justify-between items-baseline">
                    <span
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Subtotal
                    </span>
                    <span
                      className="text-[11px] uppercase tracking-[0.12em] font-medium"
                      style={{ color: tokens.onSurface }}
                    >
                      {formatCurrency(totalPrice, currency)}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <span
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Shipping
                    </span>
                    <span
                      className="text-[10px] uppercase tracking-[0.1em]"
                      style={{
                        color: totalPrice >= 15000 ? "#5a7a5a" : tokens.muted,
                      }}
                    >
                      {totalPrice >= 15000
                        ? "Complimentary"
                        : "Complimentary over INR 15,000"}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <span
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Duties & Taxes
                    </span>
                    <span
                      className="text-[10px] uppercase tracking-[0.1em]"
                      style={{ color: tokens.muted }}
                    >
                      Included
                    </span>
                  </div>
                </div>

                <div
                  className="mb-6"
                  style={{ height: 1, backgroundColor: tokens.surfaceHighest }}
                />

                <div className="flex justify-between items-baseline mb-8">
                  <span
                    className="text-[10px] uppercase tracking-[0.22em] font-medium"
                    style={{ color: tokens.onSurface }}
                  >
                    Total
                  </span>
                  <span
                    className="text-base uppercase tracking-[0.18em] font-medium"
                    style={{ color: tokens.onSurface }}
                  >
                    {formatCurrency(totalPrice, currency)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlecheckout}
                  className="w-full py-4 mb-3 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300"
                  style={{
                    backgroundColor: tokens.onSurface,
                    color: tokens.surface,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = tokens.primary;
                    e.currentTarget.style.color = tokens.onSurface;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = tokens.onSurface;
                    e.currentTarget.style.color = tokens.surface;
                  }}
                >
                  Proceed to Checkout
                </button>

                <button
                  type="button"
                  className="w-full py-4 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300"
                  style={{
                    backgroundColor: "transparent",
                    border: `1px solid ${tokens.outlineVariant}`,
                    color: tokens.onSurface,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = tokens.primary)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = tokens.outlineVariant)
                  }
                  onClick={() => navigate("/")}
                >
                  Continue Shopping
                </button>

                <p
                  className="mt-6 text-center text-[9px] uppercase tracking-[0.14em] leading-relaxed"
                  style={{ color: tokens.muted }}
                >
                  Free returns within 14 days · Authenticity guaranteed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
