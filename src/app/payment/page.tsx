"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  ArrowLeft,
  Loader2,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  Banknote,
  Info,
  Clock,
  Send,
} from "lucide-react";
import Link from "next/link";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  connector?: string;
  image: string;
}

interface Order {
  id: string;
  created_at: string;
  customer_name: string;
  customer_email: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: string;
}

const bankAccounts = [
  {
    bank: "Хаан Банк",
    logo: "🏦",
    accountName: "Мөнхбат Төгөлдөр",
    accountNumber: "48000500 5116033767",
    accountType: "IBAN",
  },
];

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    if (!orderId) {
      setError("Захиалгын дугаар олдсонгүй.");
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders?id=${orderId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Захиалга олдсонгүй");
        }

        const foundOrder = data.orders?.find(
          (o: Order) => o.id === orderId
        );

        if (!foundOrder) {
          throw new Error("Захиалга олдсонгүй");
        }

        setOrder(foundOrder);

        if (
          foundOrder.status === "processing" ||
          foundOrder.status === "shipped" ||
          foundOrder.status === "delivered"
        ) {
          router.replace("/checkout?status=paid");
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Захиалга ачаалахад алдаа гарлаа"
        );
      }
      setLoading(false);
    };

    fetchOrder();

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders?id=${orderId}`);
        const data = await res.json();
        const foundOrder = data.orders?.find((o: Order) => o.id === orderId);

        if (
          foundOrder &&
          (foundOrder.status === "processing" ||
            foundOrder.status === "shipped" ||
            foundOrder.status === "delivered")
        ) {
          router.replace("/checkout?status=paid");
        }
      } catch {
        // Silently ignore polling errors
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [orderId, router]);

  // 10 minutes deadline
  useEffect(() => {
    if (!order?.created_at) return;

    const deadline = new Date(order.created_at);
    deadline.setMinutes(deadline.getMinutes() + 10);

    const updateTimer = () => {
      const now = new Date();
      const diff = deadline.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft("Хугацаа дууссан");
        return;
      }

      const minutes = Math.floor(diff / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${minutes}:${seconds.toString().padStart(2, "0")}`);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [order?.created_at]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTransferComplete = () => {
    setShowThankYou(true);
  };

  if (showThankYou) {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-lg text-center py-16">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-emerald-500" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-4">
              Таны хүсэлтийг хүлээн авлаа! 🎉
            </h1>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Хэрэв таны төлбөр амжилттай хийгдсэн бол таны захиалга баталгаажсан болно.
              Манай дэлгүүрийг сонгосон танд баярлалаа! 🎉
            </p>
            <p className="text-zinc-500 mb-8">
              Хүргэлт 24-48 цагийн дотор таны гарт очно.
            </p>
            <Link
              href="/"
              className="inline-block bg-black text-white px-8 py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all"
            >
              Нүүр хуудас руу буцах
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <Loader2 size={40} className="animate-spin text-zinc-200 absolute inset-0 mx-auto" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-black rounded-full" />
              </div>
            </div>
            <p className="text-sm text-zinc-500 font-medium">Захиалга ачааллаж байна...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-md text-center py-20">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={40} className="text-red-500" />
            </div>
            <h1 className="text-2xl font-bold mb-3">Алдаа гарлаа</h1>
            <p className="text-zinc-500 mb-2">{error || "Захиалга олдсонгүй"}</p>
            <Link
              href="/"
              className="inline-block bg-black text-white px-8 py-3.5 font-bold text-sm tracking-wider rounded-xl hover:bg-zinc-800 transition-all mt-4"
            >
              Нүүр хуудас руу буцах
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

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-black transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Нүүр хуудас руу буцах
        </Link>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Banknote size={34} className="text-amber-500" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
            Төлбөр төлөх
          </h1>
          <p className="text-zinc-500">
            Захиалгаа баталгаажуулахын тулд доорх данс руу шилжүүлэг хийгээрэй
          </p>
        </div>

        {/* Order Info Card */}
        <div className="border border-zinc-100 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-zinc-900">
              Захиалгын мэдээлэл
            </h2>
            <span className="text-xs font-mono text-zinc-400">
              #{order.id.slice(0, 8)}
            </span>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
            {order.items.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex gap-3">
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

          <hr className="border-zinc-100 mb-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-zinc-500">
              <span>Дүн</span>
              <span className="font-semibold text-zinc-900">
                ₮{order.subtotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>Хүргэлт</span>
              <span className="font-semibold text-zinc-900">
                {order.shipping === 0 ? (
                  <span className="text-emerald-600">Үнэгүй</span>
                ) : (
                  `₮${order.shipping.toLocaleString()}`
                )}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Хямдрал</span>
                <span className="font-semibold">
                  -₮{order.discount.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          <hr className="border-zinc-100 my-4" />

          <div className="flex justify-between text-lg">
            <span className="font-bold text-zinc-900">Нийт төлөх дүн</span>
            <span className="font-extrabold text-zinc-900 text-xl">
              ₮{order.total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Bank Account - Only Khaan Bank */}
        <div className="border border-zinc-100 rounded-2xl p-6 mb-6">
          <h2 className="text-base font-bold text-zinc-900 mb-5 flex items-center gap-2">
            <Info size={18} className="text-zinc-400" />
            Банкны шилжүүлэг
          </h2>

          {bankAccounts.map((account, index) => (
            <div
              key={index}
              className="border border-zinc-100 rounded-xl p-4 hover:border-zinc-200 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{account.logo}</span>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">
                      {account.bank}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {account.accountType}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400 font-medium">
                    Дансны нэр
                  </span>
                  <span className="text-sm font-semibold text-zinc-900">
                    {account.accountName}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400 font-medium">
                    Дансны дугаар
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-zinc-900 tracking-wider font-mono">
                      {account.accountNumber}
                    </span>
                    <button
                      onClick={() => copyToClipboard(account.accountNumber)}
                      className="p-1.5 rounded-lg hover:bg-zinc-100 transition-colors"
                      title="Хуулах"
                    >
                      {copied ? (
                        <Check size={14} className="text-emerald-500" />
                      ) : (
                        <Copy size={14} className="text-zinc-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Instructions */}
        <div className="border border-amber-100 bg-amber-50/30 rounded-2xl p-6 mb-6">
          <h2 className="text-base font-bold text-zinc-900 mb-3 flex items-center gap-2">
            <Info size={18} className="text-amber-500" />
            Шилжүүлэг хийх заавар
          </h2>
          <ul className="space-y-2 text-sm text-zinc-600">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <span>
                Дээрх банкны данс руу <strong>₮{order.total.toLocaleString()}</strong> шилжүүлэг хийнэ үү.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <span>
                Шилжүүлэг хийхдээ утга хэсэгт <strong>#{order.id.slice(0, 8)}</strong> захиалгын дугаараа бичихээ бүү мартаарай.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <span>
                Шилжүүлэг хийж дууссаны дараа доорх <strong>"Шилжүүлсэн"</strong> товчийг дарна уу.
              </span>
            </li>
          </ul>
        </div>

        {/* Deadline & Transfer Button */}
        <div className="border border-zinc-100 rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-zinc-400" />
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  Төлбөр төлөх хугацаа
                </p>
                <p className="text-sm text-zinc-500">
                  Захиалга үүсгэсэн:{" "}
                  {new Date(order.created_at).toLocaleDateString("mn-MN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
            <div className="text-right">
              {timeLeft && (
                <p className={`text-lg font-bold font-mono tabular-nums ${timeLeft === "Хугацаа дууссан" ? "text-red-500" : "text-amber-600"}`}>
                  {timeLeft}
                </p>
              )}
              <p className="text-xs text-zinc-400">үлдсэн хугацаа</p>
            </div>
          </div>

          {timeLeft === "Хугацаа дууссан" && (
            <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-sm text-red-600">
              <AlertCircle size={16} />
              <span>
                Төлбөр төлөх хугацаа дууссан. Хэрэв төлбөрөө хийсэн бол бидэнтэй
                холбогдоно уу.
              </span>
            </div>
          )}
        </div>

        {/* Transfer Complete Button */}
        <button
          onClick={handleTransferComplete}
          disabled={showThankYou}
          className="w-full bg-emerald-600 text-white py-4 font-bold text-sm tracking-wider rounded-xl hover:bg-emerald-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-emerald-200"
        >
          <Send size={18} />
          Шилжүүлсэн
        </button>

        {/* Status check info */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
            <Loader2 size={14} className="animate-spin" />
            <span>Төлбөр төлсний дараа хуудас автоматаар шинэчлэгдэнэ</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white text-black font-sans antialiased flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <Loader2 size={40} className="animate-spin text-zinc-200 absolute inset-0 mx-auto" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-black rounded-full" />
              </div>
            </div>
            <p className="text-sm text-zinc-500 font-medium">Ачааллаж байна...</p>
          </div>
        </main>
        <Footer />
      </div>
    }>
      <PaymentContent />
    </Suspense>
  );
}