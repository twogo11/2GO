"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getProductBySlug } from "@/data/products";
import { useCart } from "@/context/cart-context";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
  Shield,
  Truck,
  RotateCcw,
  Minus,
  Plus,
  Sparkles,
  Package,
  Clock,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showAddedToast, setShowAddedToast] = useState(false);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-bold">Бүтээгдэхүүн олдсонгүй</h1>
          <p className="text-zinc-500 mt-3">Таны хайж буй бүтээгдэхүүн байхгүй байна.</p>
          <Link
            href="/products"
            className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-zinc-800 transition-colors"
          >
            Бүтээгдэхүүн үзэх
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const displayPrice = product.salePrice ?? product.price;
  const hasSale = product.salePrice !== undefined && product.discount !== undefined;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: displayPrice,
      quantity,
    });
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2500);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <Header />

      {/* Toast Notification */}
      <div
        className={`fixed top-24 right-4 z-50 bg-black text-white px-5 py-3 rounded-2xl shadow-2xl transition-all duration-500 flex items-center gap-3 ${
          showAddedToast
            ? "translate-x-0 opacity-100"
            : "translate-x-8 opacity-0 pointer-events-none"
        }`}
      >
        <Check size={18} className="text-green-400 shrink-0" />
        <span className="text-sm font-medium">
          Сагсанд нэмэгдлээ • {quantity} × {product.name}
        </span>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        {/* Breadcrumb */}
        <div className="pt-4 pb-2">
          <nav className="flex items-center gap-2 text-xs font-medium text-zinc-400 tracking-wide">
            <a href="/" className="hover:text-black transition-colors">Нүүр</a>
            <span>/</span>
            <a href="/products" className="hover:text-black transition-colors">Бүтээгдэхүүн</a>
            <span>/</span>
            <span className="text-zinc-700">{product.name}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 mt-4">
          {/* LEFT: Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-100 group">
              {product.images.map((imgUrl, index) => (
                <img
                  key={index}
                  src={imgUrl}
                  alt={`${product.name} - ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                    selectedImageIdx === index
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-[1.02] blur-sm pointer-events-none"
                  }`}
                />
              ))}
              <button
                onClick={() =>
                  setSelectedImageIdx(
                    (prev) => (prev - 1 + product.images.length) % product.images.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm text-black p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 shadow-lg hover:bg-white border border-zinc-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() =>
                  setSelectedImageIdx((prev) => (prev + 1) % product.images.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm text-black p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 shadow-lg hover:bg-white border border-zinc-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <ChevronRight size={20} />
              </button>
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                {selectedImageIdx + 1} / {product.images.length}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
              {product.images.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIdx(index)}
                  className={`relative shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    selectedImageIdx === index
                      ? "border-black ring-1 ring-black/20"
                      : "border-zinc-200 hover:border-zinc-400 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="flex flex-col gap-6 lg:pt-2">
            {/* Badge */}
            {hasSale && (
              <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 text-[11px] font-bold px-3 py-1.5 rounded-full w-fit uppercase tracking-wider">
                <Sparkles size={13} />
                {product.discount}%-ийн хямдрал
              </div>
            )}

            {/* Title & Brand */}
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-400 mb-1">
                {product.brand}
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                {product.name}
              </h1>
              <p className="text-base text-zinc-500 mt-2 font-medium">{product.tagline}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.round(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-zinc-200"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-black">{product.rating}</span>
                  <span className="text-sm text-zinc-400">
                    ({product.reviewCount.toLocaleString()} сэтгэгдэл)
                  </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-zinc-500 text-sm leading-relaxed">{product.description}</p>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-3xl md:text-4xl font-extrabold tracking-tight">
                 ₮{displayPrice.toLocaleString()}
              </span>
              {hasSale && (
                <>
                  <span className="text-lg text-zinc-400 line-through mb-0.5">
                   ₮{product.originalPrice!.toLocaleString()}
                  </span>
                  <span className="bg-red-50 text-red-600 text-[11px] font-bold px-2.5 py-1 rounded-full mb-0.5">
                    -{product.discount}%
                  </span>
                </>
              )}
            </div>

            <hr className="border-zinc-100" />

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <Check size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-semibold text-black">{feature.title}</span>
                    <p className="text-xs text-zinc-500 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 shrink-0">
                  Тоо хэмжээ
                </p>
                <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2.5 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center font-semibold text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-2.5 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full">
                  <Clock size={13} />
                  Зөвхөн {product.stockCount} үлдсэн
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all duration-300 active:scale-[0.98] shadow-md hover:shadow-xl"
              >
                Сагсанд хийх — ₮{displayPrice.toLocaleString()}
              </button>
              <button className="flex-1 bg-white text-black border-2 border-black py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-50 transition-all duration-300 active:scale-[0.98]">
                Худалдан авах
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 pt-1">
              <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-3">
                <Truck size={18} className="text-zinc-600 shrink-0" />
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-zinc-800">Үнэгүй хүргэлт</p>
                  <p className="text-zinc-400">3-5 ажлын өдөр</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-3">
                <RotateCcw size={18} className="text-zinc-600 shrink-0" />
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-zinc-800">30 хоногийн буцаалт</p>
                  <p className="text-zinc-400">Ямар ч асуултгүй</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-3">
                <Shield size={18} className="text-zinc-600 shrink-0" />
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-zinc-800">1 жилийн баталгаа</p>
                  <p className="text-zinc-400">Бүрэн хамруулалт</p>
                </div>
              </div>
            </div>

            {/* Specifications */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Specifications
              </h3>
              <div className="divide-y divide-zinc-50 text-[13px]">
                {product.specifications.map((spec, i) => (
                  <div key={i} className="flex justify-between py-2.5">
                    <span className="text-zinc-400">{spec.label}</span>
                    <span className="font-medium text-zinc-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Info Banner */}
        <section className="mt-16 md:mt-20 bg-zinc-50 rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            <div className="flex items-start gap-4">
              <Package size={24} className="text-zinc-600 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-black">Дээд зэргийн савлагаа</h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Бүтээгдэхүүн бүр дээд зэргийн савлагаатай, бэлэглэхэд бэлэн.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Truck size={24} className="text-zinc-600 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-black">Шуурхай, үнэгүй хүргэлт</h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Бүх захиалгад үнэгүй хүргэлт. Түргэвчилсэн хүргэлт боломжтой.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <RotateCcw size={24} className="text-zinc-600 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-black">Хялбар буцаалт</h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Сэтгэл хангалуун бус уу? 30 хоногийн дотор буцаан өгч, мөнгөө бүрэн аваарай.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}