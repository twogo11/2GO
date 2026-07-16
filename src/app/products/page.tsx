"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

const categories = ["all", "headphones", "earbuds", "earphones", "speakers"] as const;
type Category = (typeof categories)[number];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        {/* Breadcrumb */}
        <div className="pt-4 pb-2">
          <nav className="flex items-center gap-2 text-xs font-medium text-zinc-400 tracking-wide">
            <a href="/" className="hover:text-black transition-colors">Нүүр</a>
            <span>/</span>
            <span className="text-zinc-700">Бүтээгдэхүүн</span>
          </nav>
        </div>

        {/* Hero Section */}
        <div className="py-8 md:py-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Бүх бүтээгдэхүүн</h1>
          <p className="text-zinc-500 mt-3 text-base max-w-xl">
            Студийн чанарын чихэвчнээс эхлээд өдөр тутмын утасгүй чихэвч хүртэл — хамгийн шилдэг аудио тоног төхөөрөмжүүдтэй танилцаарай.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm font-semibold rounded-xl border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-black text-white border-black shadow-md"
                  : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50"
              }`}
            >
              {cat === "all" ? "Бүгд" : cat === "headphones" ? "Толгойн чихэвч" : cat === "earbuds" ? "Утасгүй чихэвч" : cat === "earphones" ? "Утастай чихэвч" : "Чанга яригч"}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-lg font-medium">Энэ ангилалд бүтээгдэхүүн олдсонгүй.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}