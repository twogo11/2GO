"use client";
import React, { useState } from 'react';
import {
  Search,
  User,
  ShoppingCart,
  Award,
  Zap,
  BadgeCheck,
  Menu,
  X
} from 'lucide-react';
import { useCart } from "@/context/cart-context";

interface MarqueeItem {
  text: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export function Header(): React.JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { itemCount, toggleCart } = useCart();

  // Урсдаг текстийн өгөгдөл
  const marqueeItems: MarqueeItem[] = [
    { text: "ДЭЭД ЗЭРГИЙН ЧАНАР", icon: Award },
    { text: "ШУУРХАЙ ХҮРГЭЛТ", icon: Zap },
    { text: "СЭТГЭЛ ХАНАМЖИЙН БАТАЛГАА", icon: BadgeCheck }
  ];

  const repeatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  // Цэсний 4 үндсэн холбоос
  const menuItems = [
    { name: "Нүүр", href: "/" },
    { name: "Chroma Buds", href: "/chromabuds" },
    { name: "Бүтээгдэхүүн", href: "/products" },
  ];

  return (
    <>
      {/* CSS Animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-infinite {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-infinite:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="w-full bg-[#121212] text-gray-300 text-[10px] py-1.5 overflow-hidden border-b border-neutral-800 relative select-none font-sans">
        <div className="animate-marquee-infinite whitespace-nowrap flex items-center">
          
          {/* Эхний давтамж */}
          <div className="flex items-center space-x-14 px-7">
            {repeatedItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span key={`group1-${idx}`} className="inline-flex items-center gap-2.5 font-bold tracking-wider text-[11px]">
                  <Icon size={14} className="text-gray-300 shrink-0" />
                  {item.text}
                </span>
              );
            })}
          </div>

          {/* Хоёр дахь давтамж */}
          <div className="flex items-center space-x-14 px-7" aria-hidden="true">
            {repeatedItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span key={`group2-${idx}`} className="inline-flex items-center gap-2.5 font-bold tracking-wider text-[11px]">
                  <Icon size={14} className="text-gray-300 shrink-0" />
                  {item.text}
                </span>
              );
            })}
          </div>
          
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md shadow-sm font-sans">
        
        <div className="max-w-7xl mx-auto px-3 md:px-12 py-2.5 flex items-center justify-between relative w-full">
          
          {/* ЗҮҮН ТАЛ: Лого болон Цэсний хэсэг */}
          <div className="flex items-center md:space-x-12 lg:space-x-16">
            
            {/* 3 зураас бүхий товчлуур (Зөвхөн утсан дээр харагдана) */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden text-gray-800 hover:text-black p-2 transition-transform duration-200 active:scale-90 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Open navigation menu"
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>

            {/* ЛОГО */}
            <a href="/" className="absolute left-1/2 transform -translate-x-1/2 md:static md:transform-none flex items-center cursor-pointer shrink-0">
              <img 
                src="https://res.cloudinary.com/do7jyitxi/image/upload/v1784022404/IMG_20260714_174559_hqznul.png"
                alt="Брэндийн лого" 
                className="w-[80px] md:w-[110px] h-auto" 
              />
            </a>

            {/* Компьютерийн цэснүүд */}
            <nav className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[15px] font-semibold text-gray-900 tracking-wide">
              {menuItems.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href} 
                  className="inline-block transition-all duration-300 hover:text-neutral-500 hover:scale-105"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          {/* БАРУУН ТАЛ: Хайлт, Профайл болон Сагс */}
          <div className="flex items-center space-x-3 md:space-x-5 text-gray-800 shrink-0">
            <button className="hidden md:flex hover:text-black transition-transform duration-300 hover:scale-110 p-2 min-w-[44px] min-h-[44px] items-center justify-center" aria-label="Search">
              <Search size={20} strokeWidth={1.8} />
            </button>
            <button className="hidden md:flex hover:text-black transition-transform duration-300 hover:scale-110 p-2 min-w-[44px] min-h-[44px] items-center justify-center" aria-label="User profile">
              <User size={20} strokeWidth={1.8} />
            </button>
            
            {/* Сагс */}
            <button 
              onClick={() => toggleCart(true)}
              className="relative hover:text-black transition-transform duration-300 hover:scale-110 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center" 
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} strokeWidth={1.8} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* 3. MOBILE SIDEBAR DRAWER */}
      <div 
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 md:hidden ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <div 
        className={`fixed top-0 left-0 bottom-0 w-[280px] bg-white z-50 p-6 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-gray-100">
          <span className="font-bold text-lg text-gray-900 tracking-wider">MENU</span>
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-95 text-gray-500 hover:text-black min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close menu"
          >
            <X size={22} strokeWidth={1.8} />
          </button>
        </div>

        <nav className="flex flex-col space-y-5 pt-8">
          {menuItems.map((item, idx) => (
            <a 
              key={idx}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-semibold text-gray-800 hover:text-black transition-colors py-3 border-b border-gray-50/50 block"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-around text-gray-600">
          <button className="flex flex-col items-center gap-1 hover:text-black p-2 min-w-[44px]" aria-label="Search">
            <Search size={20} strokeWidth={1.8} />
            <span className="text-[10px] font-semibold">Хайх</span>
          </button>
          <button className="flex flex-col items-center gap-1 hover:text-black p-2 min-w-[44px]" aria-label="User profile">
            <User size={20} strokeWidth={1.8} />
            <span className="text-[10px] font-semibold">Хэрэглэгч</span>
          </button>
        </div>
      </div>
    </>
  );
}