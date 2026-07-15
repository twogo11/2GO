"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useCart } from "@/context/cart-context";
import { ArrowLeft, Loader2, CheckCircle, Shield, Truck, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<"form" | "submitting" | "success">("form");
  const [error, setError] = useState("");

  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setStep("submitting");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          shipping_address: form.address,
          city: form.city,
          state: form.state,
          zip_code: form.zip,
          country: form.country,
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            color: item.color,
            connector: item.connector,
            image: item.image,
          })),
          subtotal,
          shipping,
          discount: 0,
          total,
          notes: form.notes,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to place order");
      }

      clearCart();
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStep("form");
    }
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-md text-center py-20">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-emerald-500" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-3">Order Placed! 🎉</h1>
            <p className="text-zinc-500 mb-2">
              Thank you for your purchase! Your order has been received.
            </p>
            <p className="text-sm text-zinc-400 mb-8">
              You'll receive a confirmation email shortly with your order details.
            </p>
            <Link
              href="/"
              className="inline-block bg-black text-white px-8 py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl md:text-3xl font-bold tracking-tight">Checkout</h1>
            <p className="text-sm text-zinc-500 mt-1">Complete your order</p>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-black transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Shipping Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="border border-zinc-100 rounded-2xl p-6 space-y-5">
              <h2 className="text-base font-bold text-zinc-900">Shipping Information</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Full Name</label>
                  <input required name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Email</label>
                  <input required type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Phone</label>
                  <input required type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Address</label>
                  <input required name="address" value={form.address} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="123 Main St, Apt 4B" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">City</label>
                  <input required name="city" value={form.city} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="New York" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">State</label>
                  <input required name="state" value={form.state} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="NY" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">ZIP Code</label>
                  <input required name="zip" value={form.zip} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all" placeholder="10001" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">Country</label>
                  <select name="country" value={form.country} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all bg-white">
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="border border-zinc-100 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-zinc-900">Order Notes (Optional)</h2>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all resize-none"
                placeholder="Any special instructions for delivery?"
              />
            </div>

            <button
              type="submit"
              disabled={step === "submitting"}
              className="w-full bg-black text-white py-4 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {step === "submitting" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Processing...
                </>
              ) : (
                `Place Order — $${total.toFixed(2)}`
              )}
            </button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="border border-zinc-100 rounded-2xl p-6 space-y-5 sticky top-28">
              <h2 className="text-base font-bold text-zinc-900">Order Summary</h2>

              <div className="space-y-3 max-h-80 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg bg-zinc-50 overflow-hidden shrink-0 border border-zinc-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-zinc-900 truncate">{item.name}</p>
                      <p className="text-xs text-zinc-400">
                        Qty: {item.quantity}
                        {item.color && ` • ${item.color}`}
                        {item.connector && ` • ${item.connector.toUpperCase()}`}
                      </p>
                      <p className="text-sm font-bold text-zinc-900 mt-0.5">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="border-zinc-100" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping</span>
                  <span className="font-semibold text-zinc-900">
                    {shipping === 0 ? <span className="text-emerald-600">Free</span> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <hr className="border-zinc-100" />

              <div className="flex justify-between text-base">
                <span className="font-bold text-zinc-900">Total</span>
                <span className="font-extrabold text-zinc-900">${total.toFixed(2)}</span>
              </div>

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
      </main>

      <Footer />
    </div>
  );
}