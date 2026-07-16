"use client";

import { useState, useEffect } from "react";
import { Header } from "../../components/header";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Shield,
  Truck,
  RotateCcw,
  CreditCard,
  Star,
  Minus,
  Plus,
  Package,
  Clock,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/cart-context";

export default function ChromaBudsPage() {
  const [selectedConnector, setSelectedConnector] = useState<
    "type-c" | "lightning"
  >("type-c");
  const [quantity, setQuantity] = useState<number>(1);
  const [currentImageIdx, setCurrentImageIdx] = useState<number>(0);
  const [showAddedToast, setShowAddedToast] = useState(false);
  const { addItem } = useCart();

  const productImages = [
    "https://res.cloudinary.com/do7jyitxi/image/upload/v1784138251/Screenshot_2026-07-15-00-22-08-334_1784046492498edit_p5tcdp.jpg",
    "https://res.cloudinary.com/do7jyitxi/image/upload/v1784138251/Screenshot_2026-07-15-00-22-22-040_com.android.chrome-edit_srxtvu.jpg",
    "https://res.cloudinary.com/do7jyitxi/image/upload/v1784138251/Screenshot_2026-07-15-00-22-33-690_com.android.chrome-edit_q4ifjn.jpg",
    "https://res.cloudinary.com/do7jyitxi/image/upload/v1784138252/Gemini_Generated_Image_uxb8k5uxb8k5uxb8_jrbia3.png",
    "https://res.cloudinary.com/do7jyitxi/image/upload/v1783949281/ea3a2502cd9bb1247607d0a5af98d58c_hz1p7p.jpg",
  ];

  useEffect(() => {
    const imageCycleInterval = setInterval(() => {
      setCurrentImageIdx((prevIdx) => (prevIdx + 1) % productImages.length);
    }, 3500);
    return () => clearInterval(imageCycleInterval);
  }, [productImages.length]);

  const chromaBudsId = `chroma-wired-${selectedConnector}`;

  const handleAddToCart = () => {
    addItem({
      id: chromaBudsId,
      productId: "chroma-wired-buds",
      name: `CHROMA Wired Buds (${selectedConnector === "type-c" ? "USB-C" : "Lightning"})`,
      image: productImages[0],
      price: 25999,
      quantity: quantity,
      connector: selectedConnector,
      maxQuantity: 9,
    });
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2500);
  };

  const product = {
    name: "CHROMA Wired Buds",
    tagline:
      "Студийн түвшний цэвэр дуугаралтыг дээд зэрэглэлийн утастай чихэвчээр мэдэр",
    salePrice: "₮25,999",
    originalPrice: "₮59,999",
    discount: 50,
    rating: 4.9,
    reviewCount: 8,
    features: [
      {
        title: "Hi-Res Audio",
        desc: "Студийн чанарын болор мэт тунгалаг аналог дуугаралт болон баялаг, гүн басс.",
      },
      {
        title: "Chromium Finish",
        desc: "Хүн бүрийн харцыг булаах дээд зэрэглэлийн хромоор бүрсэн чамин загвар.",
      },
      {
        title: "Zero Latency",
        desc: "Тоглоом тоглох, видео үзэх болон шууд дамжуулалт хийхэд төгс зохицно.",
      },
      {
        title: "Ergonomic Fit",
        desc: "Өдөржин зүүсэн ч чихэнд тухтай бөгөөд унахгүй найдвартай тогтоно.",
      },
      {
        title: "Built-in Mic",
        desc: "Утас дээрх удирдлагын тусламжтайгаар дуудлагыг илүү тод, цэвэр хийнэ.",
      },
      {
        title: "No Charging",
        desc: "Утастай холболтын ачаар дуу хөгжмөө хэзээ ч, хязгааргүй сонсоорой.",
      },
    ],
    colors: ["Chrome Silver", "Matte Black", "Rose Gold"],
    stockCount: 9,
  };

  const reviews = [
    {
      name: "user23",
      stars: 5,
      text: "say chihevchee avlaa goy zurga shigee irsn nice",
      date: "2 days ago",
    },
    {
      name: "user12",
      stars: 5,
      text: "aimr shaaajinoo bronii james",
      date: "1 day ago",
    },
    {
      name: "user34",
      stars: 5,
      text: "haigaad olku bsin yiooo gal2",
      date: "3 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased">
      <Header />

      {/* Toast Notification */}
      <div
        className={`fixed top-24 right-4 z-50 bg-black text-white px-5 py-3 rounded-lg shadow-2xl transition-all duration-500 flex items-center gap-3 ${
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

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <nav className="flex items-center gap-2 text-xs font-medium text-zinc-400 tracking-wide">
          <a href="/" className="hover:text-black transition-colors">
            Нүүр
          </a>
          <span>/</span>
          <a href="/chromabuds" className="hover:text-black transition-colors">
            Аудио
          </a>
          <span>/</span>
          <span className="text-zinc-700">{product.name}</span>
        </nav>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
          {/* LEFT: Image Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-100 group">
              {productImages.map((imgUrl, index) => (
                <img
                  key={index}
                  src={imgUrl}
                  alt={`${product.name} - ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                    currentImageIdx === index
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-[1.02] blur-sm pointer-events-none"
                  }`}
                />
              ))}
              {/* Navigation Arrows - always visible on mobile */}
              <button
                onClick={() =>
                  setCurrentImageIdx(
                    (prev) =>
                      (prev - 1 + productImages.length) % productImages.length,
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm text-black p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 shadow-lg hover:bg-white border border-zinc-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() =>
                  setCurrentImageIdx(
                    (prev) => (prev + 1) % productImages.length,
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm text-black p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 shadow-lg hover:bg-white border border-zinc-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <ChevronRight size={20} />
              </button>
              {/* Image Counter */}
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                {currentImageIdx + 1} / {productImages.length}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
              {productImages.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIdx(index)}
                  className={`relative shrink-0 w-20 h-20 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    currentImageIdx === index
                      ? "border-black ring-1 ring-black/20"
                      : "border-zinc-200 hover:border-zinc-400 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="flex flex-col gap-6 lg:pt-2">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-3 py-1.5 rounded-full w-fit uppercase tracking-wider">
              <Sparkles size={13} />
              Хамгийн их борлуулалттай
            </div>

            {/* Title & Rating */}
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                {product.name}
              </h1>
              <p className="text-base text-zinc-500 mt-2 font-medium">
                {product.tagline}
              </p>

              {/* Stars & Reviews */}
              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-black">
                  {product.rating}
                </span>
                <span className="text-sm text-zinc-400">
                  ({product.reviewCount.toLocaleString()} сэтгэгдэл)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-3xl md:text-4xl font-extrabold tracking-tight">
                {product.salePrice}
              </span>
              <span className="text-lg text-zinc-400 line-through mb-0.5">
                {product.originalPrice}
              </span>
              <span className="bg-red-50 text-red-600 text-[11px] font-bold px-2.5 py-1 rounded-full mb-0.5">
                -{product.discount}%
              </span>
            </div>

            {/* Divider */}
            <hr className="border-zinc-100" />

            {/* Key Features - Compact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <Check
                    size={15}
                    className="text-emerald-500 shrink-0 mt-0.5"
                  />
                  <div>
                    <span className="text-sm font-semibold text-black">
                      {feature.title}
                    </span>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Connector Selection */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Холбогч төрөл
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedConnector("type-c")}
                  className={`flex-1 py-3 text-sm font-semibold border rounded-xl transition-all duration-200 ${
                    selectedConnector === "type-c"
                      ? "border-black bg-black text-white shadow-md"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-400 bg-white hover:bg-zinc-50"
                  }`}
                >
                  USB-C
                </button>
                <button
                  onClick={() => setSelectedConnector("lightning")}
                  className={`flex-1 py-3 text-sm font-semibold border rounded-xl transition-all duration-200 ${
                    selectedConnector === "lightning"
                      ? "border-black bg-black text-white shadow-md"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-400 bg-white hover:bg-zinc-50"
                  }`}
                >
                  Lightning
                </button>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 w-full sm:w-auto">
                  Тоо хэмжээ
                </p>
                <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2.5 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center font-semibold text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-2.5 text-zinc-500 hover:bg-zinc-50 transition active:bg-zinc-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                {/* Low Stock */}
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
                className="flex-1 bg-black text-white py-4 sm:py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all duration-300 active:scale-[0.98] shadow-md hover:shadow-xl"
              >
                Сагсанд хийх
              </button>
              <button className="flex-1 bg-white text-black border-2 border-black py-4 sm:py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-50 transition-all duration-300 active:scale-[0.98]">
                Худалдан авах
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 pt-1">
              <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-3 sm:px-3 sm:py-3">
                <Truck size={18} className="text-zinc-600 shrink-0" />
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-zinc-800">
                    Хотын А болон Б бүсэд хүргэлттэй
                  </p>
                  <p className="text-zinc-400">24-48 цагийн дотор хүргэгдэнэ</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-3">
                <RotateCcw size={18} className="text-zinc-600 shrink-0" />
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-zinc-800">
                    Барааг буцаах боломжгүйг анхаарна уу
                  </p>
                  <p className="text-zinc-400">Ямар ч асуултгүй</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-3">
                <Shield size={18} className="text-zinc-600 shrink-0" />
                <div className="text-[11px] leading-tight">
                  <p className="font-bold text-zinc-800">
                    Худалдан авалт бүрд 3 сарын баталгаа олгоно
                  </p>
                  <p className="text-zinc-400">Бүрэн хамруулалт</p>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <section className="mt-16 md:mt-24">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight">
              Авсан хүмүүсийн сэтгэгдэл
            </h2>
            <a
              href="#"
              className="text-sm font-semibold text-zinc-500 hover:text-black transition-colors"
            >
              Бүгдийг харах →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="border border-zinc-100 rounded-2xl p-5 md:p-6 hover:border-zinc-200 transition-colors"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-black">
                    {review.name}
                  </span>
                  <span className="text-xs text-zinc-400">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SHIPPING INFO BANNER */}
        <section className="mt-12 md:mt-20 bg-zinc-50 rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            <div className="flex items-start gap-4">
              <Package size={24} className="text-zinc-600 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-black">
                  ДЭЭД ЗЭРГИЙН ЧАНАР
                </h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Чихэвч бүр бэлгэнд өгөхөд яг бэлэн чамин хайрцаг, авч явахад
                  зориулсан гэр болон силикон жийргэвчүүдтэй хамт очно.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Truck size={24} className="text-zinc-600 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-black">
                  ШУУРХАЙ ХҮРГЭЛТ
                </h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Хүргэлт: Хотын А бүсэд 6,000₮, Б бүсэд 7,000₮-өөр хүргээд өгнө
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <RotateCcw size={24} className="text-zinc-600 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-black">
                  СЭТГЭЛ ХАНАМЖИЙН БАТАЛГАА
                </h3>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  Танд ямар нэгэн санал гомдол, асуудал байвал бидэнд шууд
                  чатаар хэлээрэй.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-zinc-100 py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400 font-medium">
            © 2026 CHROMA. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-zinc-400 hover:text-black transition-colors font-medium"
            >
              Нууцлал
            </a>
            <a
              href="#"
              className="text-xs text-zinc-400 hover:text-black transition-colors font-medium"
            >
              Нөхцөл
            </a>
            <a
              href="#"
              className="text-xs text-zinc-400 hover:text-black transition-colors font-medium"
            >
              Хүргэлт
            </a>
            <a
              href="#"
              className="text-xs text-zinc-400 hover:text-black transition-colors font-medium"
            >
              Холбоо барих
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}