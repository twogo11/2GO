"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useCart } from "@/context/cart-context";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Shield, Truck, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity, clearCart } = useCart();
  const router = useRouter();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleApplyPromo = () => {
    if (promoCode.trim().toLowerCase() === "save10") {
      setPromoApplied(true);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-12">
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between mb-6 md:mb-8 flex-col sm:flex-row gap-2">
          <div>
            <h1 className="text-xl md:text-3xl font-bold tracking-tight">Shopping Cart</h1>
            <p className="text-sm text-zinc-500 mt-1">{items.length} {items.length === 1 ? "item" : "items"} in your cart</p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-black transition-colors"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ShoppingBag size={64} className="text-zinc-200 mb-6" />
            <h2 className="text-xl font-bold text-zinc-800 mb-2">Your cart is empty</h2>
            <p className="text-sm text-zinc-500 mb-8">Looks like you haven't added anything yet.</p>
            <Link
              href="/"
              className="bg-black text-white px-8 py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all duration-300"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 md:gap-6 p-4 md:p-6 border border-zinc-100 rounded-2xl hover:border-zinc-200 transition-colors"
                >
                  {/* Image */}
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl bg-zinc-50 overflow-hidden shrink-0 border border-zinc-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm md:text-base font-bold text-zinc-900">
                            {item.name}
                          </h3>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            {item.color && item.color}
                            {item.connector && ` • ${item.connector.toUpperCase()}`}
                          </p>
                        </div>
                        <p className="text-sm md:text-base font-bold text-zinc-900 shrink-0">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 md:mt-0">
                      {/* Quantity */}
                      <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 md:px-4 py-2 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-semibold text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 md:px-4 py-2 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <p className="text-xs text-zinc-400 hidden md:block">
                          ${item.price.toFixed(2)} each
                        </p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-zinc-300 hover:text-red-500 transition-colors hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Clear cart */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={clearCart}
                  className="text-xs text-zinc-400 hover:text-red-500 transition-colors font-medium"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="border border-zinc-100 rounded-2xl p-6 space-y-5 sticky top-28">
                <h2 className="text-base font-bold text-zinc-900">Order Summary</h2>

                {/* Promo Code */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code"
                      className="flex-1 px-3 py-2.5 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    />
                    <button
                      onClick={handleApplyPromo}
                      disabled={promoApplied}
                      className={`px-4 py-2.5 text-sm font-bold rounded-xl transition-all ${
                        promoApplied
                          ? "bg-emerald-50 text-emerald-600 cursor-not-allowed"
                          : "bg-black text-white hover:bg-zinc-800"
                      }`}
                    >
                      {promoApplied ? "Applied" : "Apply"}
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                      <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      Promo SAVE10 applied — 10% off
                    </p>
                  )}
                </div>

                <hr className="border-zinc-100" />

                {/* Pricing */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Subtotal</span>
                    <span className="font-semibold text-zinc-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Shipping</span>
                    <span className="font-semibold text-zinc-900">
                      {shipping === 0 ? (
                        <span className="text-emerald-600">Free</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Discount (10%)</span>
                      <span className="font-semibold">-${(subtotal * 0.1).toFixed(2)}</span>
                    </div>
                  )}
                </div>

                <hr className="border-zinc-100" />

                <div className="flex justify-between text-base">
                  <span className="font-bold text-zinc-900">Total</span>
                  <span className="font-extrabold text-zinc-900">
                    ${(promoApplied ? subtotal * 0.9 : subtotal + shipping).toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => router.push("/checkout")}
                  className="w-full bg-black text-white py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all duration-300 active:scale-[0.98] shadow-md hover:shadow-xl"
                >
                  Checkout
                </button>

                {/* Trust badges */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Shield size={14} className="shrink-0" />
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Truck size={14} className="shrink-0" />
                    <span>Free shipping on orders over $100</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <RotateCcw size={14} className="shrink-0" />
                    <span>30-day hassle-free returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}