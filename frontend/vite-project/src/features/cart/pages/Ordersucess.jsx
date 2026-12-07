import React, { useState } from "react";
import { useLocation, Link } from "react-router";

/* ─── Design tokens (same as Cart) ─── */
const tokens = {
  surface: "#fbf9f6",
  surfaceLow: "#f5f3f0",
  surfaceLowest: "#ffffff",
  surfaceHighest: "#e4e2df",
  onSurface: "#1b1c1a",
  secondary: "#7A6E63",
  muted: "#B5ADA3",
  primary: "#C9A96E",
  primarySoft: "#f3ead9",
  outlineVariant: "#d0c5b5",
  success: "#5a7a5a",
};

const serif = { fontFamily: "'Cormorant Garamond', serif" };

const formatCurrency = (amount) =>
  `INR ${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const OrderSuccess = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const orderId = params.get("order_id");
  const paymentId = params.get("payment_id");
  const amount = params.get("amount"); // in rupees

  const [copied, setCopied] = useState(false);

  const hasAmount = amount && !Number.isNaN(Number(amount));

  const paidOn = new Date().toLocaleString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const copyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(orderId || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  const steps = [
    {
      title: "Payment confirmed",
      note: "We have received your payment.",
      state: "done",
    },
    {
      title: "Preparing your order",
      note: "Your pieces are being packed with care.",
      state: "current",
    },
    {
      title: "Dispatched",
      note: "You will get tracking details by email.",
      state: "upcoming",
    },
    { title: "Delivered", note: "Arrives at your door.", state: "upcoming" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* One-time seal animation */}
      <style>{`
        @keyframes drawCheck { to { stroke-dashoffset: 0; } }
        @keyframes sealRing {
          0%   { transform: scale(0.8); opacity: 0; }
          40%  { opacity: 0.9; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        .seal-check { stroke-dasharray: 36; stroke-dashoffset: 36; animation: drawCheck 0.7s 0.25s ease-out forwards; }
        .seal-ring  { animation: sealRing 1.4s 0.1s ease-out forwards; }
        @media (prefers-reduced-motion: reduce) {
          .seal-check { animation: none; stroke-dashoffset: 0; }
          .seal-ring  { animation: none; opacity: 0; }
        }
      `}</style>

      <div
        className="relative min-h-screen overflow-hidden selection:bg-[#C9A96E]/30"
        style={{
          backgroundColor: tokens.surface,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Soft gold glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${tokens.primarySoft} 0%, transparent 70%)`,
          }}
        />

        {/* Top bar */}
        <nav
          className="relative px-8 lg:px-16 xl:px-24 pt-10 pb-6 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${tokens.surfaceHighest}` }}
        >
          <Link
            to="/"
            className="text-sm font-medium tracking-[0.35em] uppercase hover:opacity-80 transition-opacity"
            style={{ ...serif, color: tokens.primary }}
          >
            Snitch.
          </Link>
          <span
            className="text-[10px] uppercase tracking-[0.22em] font-medium"
            style={{ color: tokens.success }}
          >
            Secure payment
          </span>
        </nav>

        <main className="relative max-w-6xl mx-auto px-8 lg:px-16 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* ── LEFT: message ── */}
            <section className="lg:col-span-6">
              {/* Seal */}
              <div className="relative h-24 w-24 mb-10">
                <span
                  className="seal-ring absolute inset-0 rounded-full"
                  style={{ border: `1px solid ${tokens.primary}` }}
                />
                <span
                  className="relative flex h-24 w-24 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: tokens.primarySoft,
                    border: `1px solid ${tokens.primary}`,
                  }}
                >
                  <svg
                    width="38"
                    height="38"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      className="seal-check"
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke={tokens.primary}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <h1
                className="font-light leading-[1.05] mb-5"
                style={{
                  ...serif,
                  color: tokens.onSurface,
                  fontSize: "clamp(2.75rem, 6vw, 4.25rem)",
                }}
              >
                Payment received.
                <br />
                <span className="italic" style={{ color: tokens.secondary }}>
                  Thank you.
                </span>
              </h1>

              <p
                className="max-w-md text-sm leading-relaxed mb-10"
                style={{ color: tokens.secondary }}
              >
                Your order is confirmed and on its way to being prepared. A
                receipt has been sent to your email.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                <Link
                  to="/orders"
                  className="flex-1 py-4 text-center text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300"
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
                  View my orders
                </Link>
                <Link
                  to="/"
                  className="flex-1 py-4 text-center text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-300"
                  style={{
                    border: `1px solid ${tokens.outlineVariant}`,
                    color: tokens.onSurface,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = tokens.primary)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = tokens.outlineVariant)
                  }
                >
                  Continue shopping
                </Link>
              </div>
            </section>

            {/* ── RIGHT: receipt ── */}
            <section className="lg:col-span-6">
              <div
                style={{
                  backgroundColor: tokens.surfaceLowest,
                  boxShadow: "0 20px 40px rgba(27,28,26,0.05)",
                }}
              >
                {/* Amount */}
                <div className="px-8 pt-8 pb-7">
                  <p
                    className="text-[10px] uppercase tracking-[0.22em] font-medium mb-3"
                    style={{ color: tokens.muted }}
                  >
                    Amount paid
                  </p>
                  <p
                    className="font-light leading-none"
                    style={{
                      ...serif,
                      color: tokens.onSurface,
                      fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                    }}
                  >
                    {hasAmount ? formatCurrency(amount) : "—"}
                  </p>
                </div>

                {/* Perforation */}
                <div className="relative">
                  <span
                    className="absolute -left-3 -top-3 h-6 w-6 rounded-full"
                    style={{ backgroundColor: tokens.surface }}
                  />
                  <span
                    className="absolute -right-3 -top-3 h-6 w-6 rounded-full"
                    style={{ backgroundColor: tokens.surface }}
                  />
                  <div
                    className="mx-8"
                    style={{ borderTop: `1px dashed ${tokens.outlineVariant}` }}
                  />
                </div>

                {/* Details */}
                <dl className="px-8 py-7 flex flex-col gap-5">
                  <div className="flex justify-between items-start gap-6">
                    <dt
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Order ID
                    </dt>
                    <dd className="flex items-center gap-3 text-right">
                      <span
                        className="text-[12px] font-medium break-all"
                        style={{ color: tokens.onSurface }}
                      >
                        {orderId || "—"}
                      </span>
                      {orderId && (
                        <button
                          type="button"
                          onClick={copyOrderId}
                          className="shrink-0 px-2 py-1 text-[9px] uppercase tracking-[0.18em] font-medium transition-colors"
                          style={{
                            backgroundColor: tokens.primarySoft,
                            color: tokens.secondary,
                          }}
                        >
                          {copied ? "Copied" : "Copy"}
                        </button>
                      )}
                    </dd>
                  </div>

                  <div className="flex justify-between items-start gap-6">
                    <dt
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Payment ID
                    </dt>
                    <dd
                      className="text-[12px] font-medium break-all text-right"
                      style={{ color: tokens.onSurface }}
                    >
                      {paymentId || "—"}
                    </dd>
                  </div>

                  <div className="flex justify-between items-start gap-6">
                    <dt
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Paid via
                    </dt>
                    <dd
                      className="text-[12px] font-medium"
                      style={{ color: tokens.onSurface }}
                    >
                      Razorpay
                    </dd>
                  </div>

                  <div className="flex justify-between items-start gap-6">
                    <dt
                      className="text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: tokens.secondary }}
                    >
                      Date
                    </dt>
                    <dd
                      className="text-[12px] font-medium text-right"
                      style={{ color: tokens.onSurface }}
                    >
                      {paidOn}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* What happens next */}
              <div className="mt-10 px-2">
                <h2
                  className="font-light mb-6"
                  style={{
                    ...serif,
                    fontSize: "1.5rem",
                    color: tokens.onSurface,
                  }}
                >
                  What happens next
                </h2>

                <ol className="flex flex-col">
                  {steps.map((step, i) => {
                    const isLast = i === steps.length - 1;
                    const done = step.state === "done";
                    const current = step.state === "current";
                    return (
                      <li
                        key={step.title}
                        className="relative flex gap-5 pb-7 last:pb-0"
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[9px] top-6 bottom-0 w-px"
                            style={{
                              backgroundColor: done
                                ? tokens.primary
                                : tokens.surfaceHighest,
                            }}
                          />
                        )}
                        <span
                          className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: done
                              ? tokens.primary
                              : tokens.surfaceLowest,
                            border: `1px solid ${
                              done || current
                                ? tokens.primary
                                : tokens.outlineVariant
                            }`,
                          }}
                        >
                          {done && (
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M5 12.5l4.5 4.5L19 7.5"
                                stroke="#fff"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                          {current && (
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: tokens.primary }}
                            />
                          )}
                        </span>
                        <div>
                          <p
                            className="text-[11px] uppercase tracking-[0.16em] font-medium mb-1"
                            style={{
                              color:
                                done || current
                                  ? tokens.onSurface
                                  : tokens.muted,
                            }}
                          >
                            {step.title}
                          </p>
                          <p
                            className="text-[12px] leading-relaxed"
                            style={{ color: tokens.secondary }}
                          >
                            {step.note}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>
          </div>

          <p
            className="mt-16 text-center text-[9px] uppercase tracking-[0.14em] leading-relaxed"
            style={{ color: tokens.muted }}
          >
            Need help? Contact us with your order ID · Free returns within 14
            days
          </p>
        </main>
      </div>
    </>
  );
};

export default OrderSuccess;
