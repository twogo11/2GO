"use client";

import React from "react";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/cart-context";

export function CartDrawer() {
  const { items, itemCount, subtotal, isOpen, toggleCart, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => toggleCart(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-zinc-100 shrink-0">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-zinc-700" />
              <span className="text-base font-bold text-zinc-900">
                Сагс {itemCount > 0 && `(${itemCount})`}
              </span>
          </div>
          <button
            onClick={() => toggleCart(false)}
            className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500 hover:text-black min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-zinc-400">
              <ShoppingBag size={48} className="mb-4 text-zinc-200" />
              <p className="text-sm font-semibold text-zinc-500">Сагс хоосон байна</p>
              <p className="text-xs mt-1">Бүтээгдэхүүн нэмж эхэлнэ үү.</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 py-4 border-b border-zinc-50 last:border-b-0"
              >
                {/* Image */}
                <div className="w-20 h-20 rounded-xl bg-zinc-50 overflow-hidden shrink-0 border border-zinc-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-zinc-900 truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {item.color && `${item.color}`}
                    {item.connector && ` • ${item.connector.toUpperCase()}`}
                  </p>
                  <p className="text-sm font-semibold text-zinc-900 mt-1">
                    ₮{(item.price * item.quantity).toLocaleString()}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="px-2.5 py-1 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-2.5 py-1 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-zinc-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-zinc-100 px-6 py-5 space-y-4 shrink-0">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500 font-medium">Дүн</span>
              <span className="text-base font-bold text-zinc-900">
                  ₮{subtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Хүргэлт ба татварыг төлбөр төлөх хэсэгт тооцно.
            </p>
            <a
              href="/cart"
              onClick={() => toggleCart(false)}
              className="flex items-center justify-center w-full bg-black text-white py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all duration-300 gap-2"
            >
              Сагс үзэх
              <ArrowRight size={16} />
            </a>
            <button
              onClick={clearCart}
              className="w-full text-center text-xs text-zinc-400 hover:text-red-500 transition-colors font-medium"
            >
              Сагс хоослох
            </button>
          </div>
        )}
      </div>
    </>
  );
}