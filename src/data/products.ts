import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "sonicpulse-flow-harmony",
    name: "Flow Harmony",
    tagline: "Premium over-ear headphones with adaptive noise cancellation",
    description:
      "Experience a harmonious blend of premium sound quality and ergonomic design that allows for all-day comfortable listening.",
    brand: "SonicPulse",
    category: "headphones",
    price: 999.00,
    images: [
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/ea3a2502cd9bb1247607d0a5af98d58c_hz1p7p.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/70767da20686b10da517732e069c8682_vz7jq6.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/e1b565d1d55ac938690ae882ef2e09af_gqtuox.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/732f34acffe20638f5581655f1c69188_ih8vql.jpg",
      "https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=400",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400",
    ],
    colors: [
      { name: "Gold Tone", image: "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/ea3a2502cd9bb1247607d0a5af98d58c_hz1p7p.jpg", available: true, key: "gold" },
      { name: "Dark Gray", image: "https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=200", available: false, key: "darkgray" },
      { name: "Warm Beige", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200", available: true, key: "warmbeige" },
      { name: "Midnight Blue", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200", available: true, key: "midnightblue" },
      { name: "Obsidian Black", image: "https://images.unsplash.com/photo-1491929007750-dce8ba7726c5?q=80&w=200", available: true, key: "obsidianblack" },
    ],
    features: [
      { title: "Adaptive ANC", desc: "Intelligent noise cancellation that adapts to your environment." },
      { title: "Hi-Res Audio", desc: "Certified high-resolution audio with rich, detailed soundstage." },
      { title: "38hr Battery", desc: "All-day battery life with quick charging capability." },
      { title: "Bluetooth 5.1", desc: "Stable wireless connection with multipoint pairing." },
      { title: "Premium Build", desc: "Luxury materials with ergonomic design for all-day wear." },
      { title: "Built-in Mic", desc: "Crystal-clear calls with advanced microphone array." },
    ],
    specifications: [
      { label: "Driver size", value: "40mm" },
      { label: "Product weight", value: "323 g" },
      { label: "Battery life", value: "38h" },
      { label: "Bluetooth®", value: "v5.1" },
      { label: "Noise cancellation", value: "Adaptive active" },
    ],
    rating: 5.0,
    reviewCount: 42,
    stockCount: 15,
    slug: "flow-harmony",
  },
  {
    id: "chroma-wired-buds",
    name: "CHROMA Wired Buds",
    tagline: "Premium wired earphones with studio-grade audio",
    description:
      "Studio-grade crystal clear analog sound with rich bass. Premium chrome-plated design that turns heads with zero-latency audio perfect for gaming, videos, and live streaming.",
    brand: "CHROMA",
    category: "earphones",
    price: 59.99,
    originalPrice: 59.99,
    salePrice: 29.99,
    discount: 50,
    images: [
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/732f34acffe20638f5581655f1c69188_ih8vql.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/e1b565d1d55ac938690ae882ef2e09af_gqtuox.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/ea3a2502cd9bb1247607d0a5af98d58c_hz1p7p.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/70767da20686b10da517732e069c8682_vz7jq6.jpg",
      "https://res.cloudinary.com/do7jyitxi/image/upload/v1783945941/Screenshot_2026-07-13-20-27-37-154_com.pinterest_1783945890068edit_xlcek9.jpg",
    ],
    colors: [
      { name: "Chrome Silver", image: "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/732f34acffe20638f5581655f1c69188_ih8vql.jpg", available: true, key: "chrome-silver" },
      { name: "Matte Black", image: "https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=200", available: true, key: "matte-black" },
      { name: "Rose Gold", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200", available: true, key: "rose-gold" },
    ],
    features: [
      { title: "Hi-Res Audio", desc: "Studio-grade crystal clear analog sound with rich bass." },
      { title: "Chromium Finish", desc: "Premium chrome-plated design that turns heads." },
      { title: "Zero Latency", desc: "Perfect for gaming, videos, and live streaming." },
      { title: "Ergonomic Fit", desc: "Designed for all-day comfort, stays secure in ear." },
      { title: "Built-in Mic", desc: "Clear calling with inline remote control." },
      { title: "No Charging", desc: "Wired connection means unlimited playback." },
    ],
    specifications: [
      { label: "Driver size", value: "10mm" },
      { label: "Frequency response", value: "20Hz - 20kHz" },
      { label: "Impedance", value: "32Ω" },
      { label: "Cable length", value: "1.2m" },
      { label: "Connector", value: "USB-C / Lightning" },
    ],
    rating: 4.9,
    reviewCount: 8046,
    stockCount: 9,
    slug: "chroma-wired-buds",
  },
  {
    id: "sonicpulse-bass-boost",
    name: "Bass Boost Pro",
    tagline: "Deep bass wireless earbuds with 48hr playtime",
    description:
      "Engineered for bass lovers. Feel every beat with the powerful 12mm drivers while enjoying all-day comfort and a stunning 48 hours of battery life.",
    brand: "SonicPulse",
    category: "earbuds",
    price: 149.00,
    originalPrice: 199.00,
    salePrice: 149.00,
    discount: 25,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?q=80&w=600",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=600",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600",
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=600",
    ],
    colors: [
      { name: "Jet Black", image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?q=80&w=200", available: true, key: "jet-black" },
      { name: "Pure White", image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=200", available: true, key: "pure-white" },
      { name: "Ocean Blue", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200", available: false, key: "ocean-blue" },
    ],
    features: [
      { title: "Deep Bass", desc: "Powerful 12mm drivers delivering earth-shaking bass." },
      { title: "48hr Battery", desc: "Industry-leading battery life with charging case." },
      { title: "IPX5 Waterproof", desc: "Sweat and water resistant for workouts." },
      { title: "Touch Controls", desc: "Intuitive touch interface for music and calls." },
      { title: "Fast Charging", desc: "10-minute charge gives 2 hours of playback." },
      { title: "Comfort Fit", desc: "Ergonomic design with multiple ear tip sizes." },
    ],
    specifications: [
      { label: "Driver size", value: "12mm" },
      { label: "Battery life", value: "48h (with case)" },
      { label: "Water resistance", value: "IPX5" },
      { label: "Bluetooth®", value: "v5.3" },
      { label: "Weight", value: "5.2g per bud" },
    ],
    rating: 4.7,
    reviewCount: 3214,
    stockCount: 25,
    slug: "bass-boost-pro",
  },
  {
    id: "chroma-studio-monitor",
    name: "Studio Monitor Pro",
    tagline: "Professional studio monitoring headphones for creators",
    description:
      "Reference-grade studio headphones with flat frequency response for accurate audio monitoring. Precision-engineered for producers, musicians, and audio engineers.",
    brand: "CHROMA",
    category: "headphones",
    price: 249.00,
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600",
      "https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=600",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?q=80&w=600",
    ],
    colors: [
      { name: "Studio Black", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200", available: true, key: "studio-black" },
      { name: "Professional White", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200", available: true, key: "pro-white" },
    ],
    features: [
      { title: "Flat Response", desc: "Accurate, uncolored sound for critical monitoring." },
      { title: "Closed-Back", desc: "Excellent isolation for recording environments." },
      { title: "Detachable Cable", desc: "Locking cable system for studio reliability." },
      { title: "Velour Pads", desc: "Breathable ear cushions for long sessions." },
      { title: "Collapsible", desc: "Fold-flat design for easy portability." },
      { title: "Hi-Fi Drivers", desc: "Custom 45mm drivers with neodymium magnets." },
    ],
    specifications: [
      { label: "Driver size", value: "45mm" },
      { label: "Frequency response", value: "10Hz - 40kHz" },
      { label: "Impedance", value: "64Ω" },
      { label: "Cable length", value: "3m (coiled)" },
      { label: "Weight", value: "285 g" },
    ],
    rating: 4.8,
    reviewCount: 1587,
    stockCount: 12,
    slug: "studio-monitor-pro",
  },
  {
    id: "sonicpulse-sport-fit",
    name: "Sport Fit Wireless",
    tagline: "Secure-fit wireless earbuds for active lifestyles",
    description:
      "Engineered for athletes and active users. Secure ear-hook design stays put during the most intense workouts with sweatproof construction and rich motivational sound.",
    brand: "SonicPulse",
    category: "earbuds",
    price: 79.00,
    originalPrice: 99.00,
    salePrice: 79.00,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=600",
      "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?q=80&w=600",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=600",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600",
    ],
    colors: [
      { name: "Black", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=200", available: true, key: "black" },
      { name: "Neon Green", image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?q=80&w=200", available: true, key: "neon-green" },
      { name: "Orange", image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=200", available: true, key: "orange" },
    ],
    features: [
      { title: "Ear-Hook Design", desc: "Secure fit stays in place during any activity." },
      { title: "IPX7 Waterproof", desc: "Fully sweatproof and rain-resistant." },
      { title: "32hr Battery", desc: "Long-lasting battery for marathon sessions." },
      { title: "Bass Boost", desc: "Enhanced low-end for workout motivation." },
      { title: "Ambient Mode", desc: "Stay aware of your surroundings while running." },
      { title: "Voice Control", desc: "Hands-free operation with voice assistant." },
    ],
    specifications: [
      { label: "Driver size", value: "10mm" },
      { label: "Battery life", value: "32h (with case)" },
      { label: "Water resistance", value: "IPX7" },
      { label: "Bluetooth®", value: "v5.2" },
      { label: "Weight", value: "6.5g per bud" },
    ],
    rating: 4.5,
    reviewCount: 5623,
    stockCount: 30,
    slug: "sport-fit-wireless",
  },
  {
    id: "chroma-soundbar-mini",
    name: "CHROMA Soundbar Mini",
    tagline: "Compact soundbar with room-filling audio",
    description:
      "Big sound from a small package. The CHROMA Soundbar Mini delivers crystal-clear dialogue and surprising bass depth for your desktop, bedroom, or small living space.",
    brand: "CHROMA",
    category: "speakers",
    price: 179.00,
    originalPrice: 229.00,
    salePrice: 179.00,
    discount: 22,
    images: [
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?q=80&w=600",
      "https://images.unsplash.com/photo-1546435770-a3e426da471b?q=80&w=600",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600",
    ],
    colors: [
      { name: "Carbon Black", image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?q=80&w=200", available: true, key: "carbon-black" },
      { name: "Slate Gray", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200", available: true, key: "slate-gray" },
    ],
    features: [
      { title: "Room-Filling Sound", desc: "Dual full-range drivers with passive radiator." },
      { title: "Bluetooth 5.0", desc: "Wireless streaming from any device." },
      { title: "Compact Design", desc: "Fits perfectly under any monitor or TV." },
      { title: "Built-in Subwoofer", desc: "Surprising bass from a compact chassis." },
      { title: "Remote Control", desc: "Full control from across the room." },
      { title: "Multiple Inputs", desc: "Bluetooth, USB-C, and 3.5mm aux input." },
    ],
    specifications: [
      { label: "Total power", value: "40W" },
      { label: "Driver size", value: "2× 2.5\" full-range" },
      { label: "Frequency response", value: "60Hz - 20kHz" },
      { label: "Dimensions", value: "16\" × 3\" × 2.5\"" },
      { label: "Weight", value: "1.8 kg" },
    ],
    rating: 4.6,
    reviewCount: 2103,
    stockCount: 18,
    slug: "soundbar-mini",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.salePrice !== undefined && p.discount !== undefined);
}