"use client";

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star 
} from 'lucide-react';
import { useCart } from "@/context/cart-context";

interface ColorVariant {
  name: string;
  image: string;
  available: boolean;
  key: string;
}

interface ProductSpecification {
  label: string;
  value: string;
}

const primaryProductImage: string = "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/ea3a2502cd9bb1247607d0a5af98d58c_hz1p7p.jpg";

const productImages: string[] = [
  primaryProductImage,
  "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/70767da20686b10da517732e069c8682_vz7jq6.jpg",
  "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/e1b565d1d55ac938690ae882ef2e09af_gqtuox.jpg",
  "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/732f34acffe20638f5581655f1c69188_ih8vql.jpg",
  "https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=400",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400"
];

const colorVariants: ColorVariant[] = [
  { name: 'Gold Tone', image: primaryProductImage, available: true, key: 'gold' },
  { name: 'Dark Gray', image: 'https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=200', available: false, key: 'darkgray' },
  { name: 'Warm Beige', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200', available: true, key: 'warmbeige' },
  { name: 'Midnight Blue', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200', available: true, key: 'midnightblue' },
  { name: 'Obsidian Black', image: 'https://images.unsplash.com/photo-1491929007750-dce8ba7726c5?q=80&w=200', available: true, key: 'obsidianblack' },
];

export function Product() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('gold');
  const { addItem } = useCart();

  const productSpecs: ProductSpecification[] = [
    { label: 'Driver size', value: '40mm' },
    { label: 'Product weight', value: '323 g' },
    { label: 'Battery life', value: '38h' },
    { label: 'Bluetooth®', value: 'v5.1' },
    { label: 'Noise cancellation', value: 'Adaptive active' },
  ];

  return (
    <div className="bg-white min-h-screen text-[#111111] antialiased">
      <div className="container mx-auto px-6 py-12 md:py-24 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* ЗҮҮН ТАЛ: Зургийн цомог */}
          <div className="space-y-6">
            <div className="relative bg-[#F4F4F5] rounded-2xl aspect-square flex items-center justify-center group select-none overflow-hidden">
              {/* Гол зураг */}
              <img
                src={productImages[selectedImageIndex]}
                alt="SonicPulse Flow Harmony"
                className="max-h-[75%] max-w-[75%] object-contain mix-blend-multiply transition-transform duration-300"
              />

              {/* Зүүн/Баруун сумнууд (Mobile дээр үргэлж харагдана) */}
              <button 
                onClick={() => setSelectedImageIndex(prev => prev > 0 ? prev - 1 : productImages.length - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm w-11 h-11 rounded-full flex items-center justify-center text-gray-800 shadow-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setSelectedImageIndex(prev => prev < productImages.length - 1 ? prev + 1 : 0)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm w-11 h-11 rounded-full flex items-center justify-center text-gray-800 shadow-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Жижиг зургууд (Thumbnails) */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none justify-center">
              {productImages.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`shrink-0 w-16 h-16 p-1.5 rounded-lg bg-[#F4F4F5] border flex items-center justify-center transition-all ${selectedImageIndex === index ? 'border-black ring-1 ring-black' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={imgUrl} alt={`Thumbnail ${index + 1}`} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                </button>
              ))}
            </div>
          </div>

          {/* БАРУУН ТАЛ: Мэдээлэл & Худалдан авалт */}
          <div className="space-y-8 py-2">
            {/* Толгой хэсэг */}
            <div className="space-y-3">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-gray-400">SonicPulse</p>
              <h1 className="text-3xl font-normal tracking-tight text-gray-900">Flow Harmony</h1>
              
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xl font-light text-gray-900">₮999.00</span>
                <div className="w-px h-3 bg-gray-200"></div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Star className="fill-gray-900 text-gray-900 h-3 w-3" />
                  <span className="font-medium text-gray-900">5.0</span>
                  <span className="text-gray-400">(42 reviews)</span>
                </div>
              </div>
            </div>

            {/* Тайлбар */}
            <p className="text-gray-500 text-[14px] leading-relaxed max-w-md">
              Experience a harmonious blend of premium sound quality and ergonomic design that allows for all-day comfortable listening.
            </p>

            <hr className="border-gray-100" />

            {/* Өнгө сонголт */}
            <div className="space-y-3">
              <p className="text-[13px] font-medium text-gray-400">
                Color — <span className="text-gray-900">{colorVariants.find(c => c.key === selectedColor)?.name}</span>
              </p>
              <div className="flex gap-3">
                {colorVariants.map(variant => (
                  <button
                    key={variant.key}
                    onClick={() => variant.available && setSelectedColor(variant.key)}
                    className={`relative w-8 h-8 rounded-full border p-0.5 transition-all ${selectedColor === variant.key ? 'border-black ring-1 ring-black' : 'border-transparent'} ${!variant.available ? 'opacity-20 cursor-not-allowed' : 'hover:scale-105'}`}
                    disabled={!variant.available}
                  >
                    <img src={variant.image} alt={variant.name} className="w-full h-full rounded-full object-cover" />
                    {!variant.available && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-[1px] bg-black rotate-45 absolute"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Сагсанд хийх товч */}
            <div className="pt-2">
              <button
                onClick={() =>
                  addItem({
                    productId: "sonicpulse-flow-harmony",
                    name: `SonicPulse Flow Harmony (${colorVariants.find(c => c.key === selectedColor)?.name})`,
                    image: productImages[0],
                    price: 999.00,
                    quantity: 1,
                    color: colorVariants.find(c => c.key === selectedColor)?.name,
                  })
                }
                className="w-full bg-black hover:bg-gray-900 text-white text-[14px] font-medium py-4 rounded-lg transition-colors tracking-wide"
              >
                Add to Cart — ₮999.00
              </button>
              <p className="text-[11px] text-gray-400 text-center mt-3">Complimentary shipping & 2-year warranty included.</p>
            </div>

            <hr className="border-gray-100" />

            {/* Үндсэн үзүүлэлтүүд (Хайрцаггүй, цэвэрхэн жагсаалт) */}
            <div className="space-y-3">
              <h3 className="text-[12px] font-medium tracking-wider uppercase text-gray-400">Specifications</h3>
              <div className="divide-y divide-gray-50 text-[13px]">
                {productSpecs.map(({ label, value }, i) => (
                  <div key={i} className="flex justify-between py-2.5">
                    <span className="text-gray-400">{label}</span>
                    <span className="font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}