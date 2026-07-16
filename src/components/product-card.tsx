"use client";

import React from "react";
import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const displayPrice = product.salePrice ?? product.price;
  const hasSale = product.salePrice !== undefined && product.discount !== undefined;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: displayPrice,
      quantity: 1,
    });
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block bg-white rounded-2xl border border-zinc-100 overflow-hidden hover:border-zinc-200 hover:shadow-lg transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-zinc-50 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Sale Badge */}
        {hasSale && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            -{product.discount}%
          </div>
        )}

        {/* Шуурхай нэмэх товч */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-black p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-105"
        >
          <ShoppingBag size={16} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        {/* Brand */}
        <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-zinc-400">
          {product.brand}
        </p>

        {/* Name */}
        <h3 className="text-sm font-semibold text-zinc-900 leading-tight group-hover:text-black transition-colors">
          {product.name}
        </h3>

        {/* Tagline */}
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
          {product.tagline}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-zinc-200"}
              />
            ))}
          </div>
          <span className="text-[11px] text-zinc-400 font-medium">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 pt-1">
          {hasSale ? (
            <>
              <span className="text-base font-bold text-zinc-900">
                ₮{product.salePrice!.toLocaleString()}
              </span>
              <span className="text-sm text-zinc-400 line-through">
                ₮{product.originalPrice!.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="text-base font-bold text-zinc-900">
              ₮{product.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}