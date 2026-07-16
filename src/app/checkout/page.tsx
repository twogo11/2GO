"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useCart } from "@/context/cart-context";
import {
  ArrowLeft,
  Loader2,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<"form" | "submitting" | "success">("form");
  const [error, setError] = useState("");

  const shipping = subtotal >= 30000 ? 0 : 6000;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    phone2: "",
    address_detail: "",
    address_khot: "",
    address_duureg: "",
    address_khoroo: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Утасны дугаарын формат шалгах (8 оронтой)
    const phoneRegex = /^\d{8}$/;
    if (!phoneRegex.test(form.phone)) {
      setError("Утасны дугаар 8 оронтой байх ёстой.");
      return;
    }
    if (form.phone2 && !phoneRegex.test(form.phone2)) {
      setError("Нэмэлт утасны дугаар 8 оронтой байх ёстой.");
      return;
    }

    if (items.length === 0) {
      setError("Таны сагс хоосон байна.");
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
          customer_phone2: form.phone2,
          address_detail: form.address_detail,
          address_khot: form.address_khot,
          address_duureg: form.address_duureg,
          address_khoroo: form.address_khoroo,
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
        throw new Error(data.error || "Захиалга үүсгэхэд алдаа гарлаа");
      }

      const data = await res.json();
      clearCart();
      
      // Redirect to payment page with order ID
      window.location.href = `/payment?orderId=${data.order.id}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ямар нэгэн алдаа гарлаа");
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
            <h1 className="text-2xl md:text-3xl font-bold mb-3">
              Захиалга амжилттай! 🎉
            </h1>
            <p className="text-zinc-500 mb-2">
              Худалдан авалт хийсэн танд баярлалаа! Таны захиалга хүлээн авагдлаа.
            </p>
            <p className="text-sm text-zinc-400 mb-8">
              Тун удахгүй бид тантай холбогдож захиалгыг баталгаажуулах болно.
            </p>
            <Link
              href="/"
              className="inline-block bg-black text-white px-8 py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all"
            >
              Дэлгүүрээр үргэлжлүүлэх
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
            <h1 className="text-xl md:text-3xl font-bold tracking-tight">
              Төлбөр төлөх
            </h1>
            <p className="text-sm text-zinc-500 mt-1">Захиалгаа баталгаажуулна уу</p>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-black transition-colors"
          >
            <ArrowLeft size={16} />
            Сагс руу буцах
          </Link>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Хүргэлтийн мэдээлэл */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="border border-zinc-100 rounded-2xl p-6 space-y-5">
              <h2 className="text-base font-bold text-zinc-900">
                Хүргэлтийн мэдээлэл
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Нэр
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="Овог нэр"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Утас
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={8}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="99112233"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Нэмэлт утас
                  </label>
                  <input
                    type="tel"
                    name="phone2"
                    value={form.phone2}
                    onChange={handleChange}
                    maxLength={8}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="88112233 (Заавал бичих шаардлагагүй)"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Имэйл
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="example@gmail.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Хот
                  </label>
                  <input
                    required
                    name="address_khot"
                    value={form.address_khot}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="Улаанбаатар"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Дүүрэг
                  </label>
                  <input
                    required
                    name="address_duureg"
                    value={form.address_duureg}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="Баянзүрх"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Хороо
                  </label>
                  <input
                    required
                    name="address_khoroo"
                    value={form.address_khoroo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="1-р хороо"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5 uppercase tracking-wider">
                    Дэлгэрэнгүй хаяг
                  </label>
                  <input
                    required
                    name="address_detail"
                    value={form.address_detail}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                    placeholder="Баянзүрх дүүрэг, 1-р хороо, Сүхбаатарын гудамж, 123 тоот"
                  />
                </div>
              </div>
            </div>

            <div className="border border-zinc-100 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-zinc-900">
                Тэмдэглэл (Заавал бичих шаардлагагүй)
              </h2>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all resize-none"
                placeholder="Хүргэлттэй холбоотой нэмэлт зааварчилгаа байвал бичнэ үү..."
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
                  Боловсруулж байна...
                </>
              ) : (
                `Захиалах — ₮${total.toLocaleString()}`
              )}
            </button>
          </form>

          {/* Захиалгын дүн */}
          <div className="lg:col-span-2">
            <div className="border border-zinc-100 rounded-2xl p-6 space-y-5 sticky top-28">
              <h2 className="text-base font-bold text-zinc-900">
                Захиалгын дүн
              </h2>

              <div className="space-y-3 max-h-80 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg bg-zinc-50 overflow-hidden shrink-0 border border-zinc-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-zinc-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        Тоо: {item.quantity}
                        {item.color && ` • ${item.color}`}
                        {item.connector && ` • ${item.connector.toUpperCase()}`}
                      </p>
                      <p className="text-sm font-bold text-zinc-900 mt-0.5">
                        ₮{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="border-zinc-100" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-zinc-500">
                  <span>Дүн</span>
                  <span className="font-semibold text-zinc-900">
                    ₮{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Хүргэлт</span>
                  <span className="font-semibold text-zinc-900">
                    {shipping === 0 ? (
                      <span className="text-emerald-600">Үнэгүй</span>
                    ) : (
                      `₮${shipping.toLocaleString()}`
                    )}
                  </span>
                </div>
              </div>

              <hr className="border-zinc-100" />

              <div className="flex justify-between text-base">
                <span className="font-bold text-zinc-900">Нийт</span>
                <span className="font-extrabold text-zinc-900">
                  ₮{total.toLocaleString()}
                </span>
              </div>

              
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
