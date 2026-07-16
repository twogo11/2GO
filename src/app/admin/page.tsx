"use client";

import { useState, useEffect } from "react";
import {
  Loader2,
  LogOut,
  Package,
  Search,
  ChevronDown,
  Clock,
  CheckCircle,
  Truck,
  ShoppingBag,
  TrendingUp,
  Users,
  RefreshCw,
  Eye,
  EyeOff,
  Mail,
  Phone,
  MapPin,
  FileText,
  AlertCircle,
  CreditCard,
  Box,
  ArrowUpRight,
  X,
} from "lucide-react";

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
  customer_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: "awaiting_payment" | "pending" | "processing" | "shipped" | "delivered";
  notes: string;
}

const statusIcons: Record<string, React.ReactNode> = {
  awaiting_payment: <Clock size={16} className="text-purple-500" />,
  pending: <Clock size={16} className="text-amber-500" />,
  processing: <Loader2 size={16} className="text-blue-500" />,
  shipped: <Truck size={16} className="text-indigo-500" />,
  delivered: <CheckCircle size={16} className="text-emerald-500" />,
};

const statusConfig = {
  awaiting_payment: {
    label: "Awaiting Payment",
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    dot: "bg-purple-500",
    badge: "bg-purple-100 text-purple-700",
  },
  pending: {
    label: "Pending",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-500",
    badge: "bg-amber-100 text-amber-700",
  },
  processing: {
    label: "Processing",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
    badge: "bg-blue-100 text-blue-700",
  },
  shipped: {
    label: "Shipped",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
    dot: "bg-indigo-500",
    badge: "bg-indigo-100 text-indigo-700",
  },
  delivered: {
    label: "Delivered",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    badge: "bg-emerald-100 text-emerald-700",
  },
};

const statusFlow = ["awaiting_payment", "pending", "processing", "shipped", "delivered"] as const;

function LoginPage({ onLogin }: { onLogin: (pw: string) => Promise<void> }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onLogin(password);
    } catch {
      setError("Invalid password. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-black/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-black/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-sm w-full relative">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-zinc-900 to-black rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-black/10">
            <Package size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">2GO Admin</h1>
          <p className="text-sm text-zinc-500 mt-1.5">
            Secure order management portal
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-sm border border-zinc-200 rounded-2xl p-7 space-y-5 shadow-xl shadow-black/5"
        >
          <div>
            <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-widest">
              Admin Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                className={`w-full px-4 py-3 pr-11 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-black/15 transition-all bg-white ${
                  error
                    ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                    : "border-zinc-200 focus:border-black"
                }`}
                placeholder="Enter admin password"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-gradient-to-r from-zinc-900 to-black text-white py-3.5 font-semibold text-sm tracking-wider rounded-xl hover:from-black hover:to-zinc-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 shadow-lg shadow-black/10 active:scale-[0.98]"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <ArrowUpRight size={16} />
            )}
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-xs text-zinc-400 mt-6">
          Authorized personnel only
        </p>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchOrders = async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await fetch(`/api/orders?status=${filter}`);
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotification({
          type: "error",
          message: data.error || "Failed to update order",
        });
        return;
      }
      setNotification({
        type: "success",
        message: `Order status updated to ${status}`,
      });
      await fetchOrders(true);
      if (selectedOrder?.id === id) {
        setSelectedOrder({
          ...selectedOrder,
          status: status as Order["status"],
        });
      }
    } catch (err) {
      console.error("Failed to update order", err);
      setNotification({
        type: "error",
        message: "Network error. Could not update order.",
      });
    }
  };

  const filteredOrders = orders.filter((o) =>
    search
      ? o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
        o.customer_email.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase())
      : true,
  );

  const awaitingPaymentOrders = orders.filter((o) => o.status === "awaiting_payment");
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const processingOrders = orders.filter((o) => o.status === "processing");
  const shippedOrders = orders.filter((o) => o.status === "shipped");
  const deliveredOrders = orders.filter((o) => o.status === "delivered");

  const stats = [
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "text-zinc-900",
      bg: "bg-zinc-100",
      iconBg: "bg-zinc-900",
      change: null as number | null,
    },
    {
      label: "Awaiting Payment",
      value: awaitingPaymentOrders.length,
      icon: Clock,
      color: "text-purple-600",
      bg: "bg-purple-50",
      iconBg: "bg-purple-500",
      change: null as number | null,
    },
    {
      label: "Pending",
      value: pendingOrders.length,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      iconBg: "bg-amber-500",
      change: null as number | null,
    },
    {
      label: "Processing",
      value: processingOrders.length,
      icon: Loader2,
      color: "text-blue-600",
      bg: "bg-blue-50",
      iconBg: "bg-blue-500",
      change: null as number | null,
    },
    {
      label: "Shipped",
      value: shippedOrders.length,
      icon: Truck,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      iconBg: "bg-indigo-500",
      change: null as number | null,
    },
    {
      label: "Delivered",
      value: deliveredOrders.length,
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-500",
      change: null as number | null,
    },
  ];

  const revenue = deliveredOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans antialiased">
      {/* Admin Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-zinc-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 bg-gradient-to-br from-zinc-900 to-black rounded-xl flex items-center justify-center shadow-md shadow-black/10">
                <Package size={18} className="text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold tracking-tight">2GO Admin</h1>
                <p className="text-[11px] text-zinc-400 font-medium">
                  Order Management
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => fetchOrders(true)}
                disabled={refreshing}
                className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-700 transition-colors px-3 py-2 rounded-lg hover:bg-zinc-100 disabled:opacity-50"
                title="Refresh orders"
              >
                <RefreshCw
                  size={15}
                  className={refreshing ? "animate-spin" : ""}
                />
                <span className="hidden sm:inline font-medium">Refresh</span>
              </button>

              <div className="h-6 w-px bg-zinc-200" />

              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-2 text-sm text-zinc-500 hover:text-red-500 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline font-medium">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-4 right-4 z-[70] max-w-sm transition-all duration-300">
          <div
            className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg ${
              notification.type === "error"
                ? "bg-red-50 border-red-200 text-red-800"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            {notification.type === "error" ? (
              <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-500" />
            ) : (
              <CheckCircle
                size={18}
                className="shrink-0 mt-0.5 text-emerald-500"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">
                {notification.type === "error" ? "Error" : "Success"}
              </p>
              <p className="text-sm opacity-80">{notification.message}</p>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
          />
          <div className="relative bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-4">
              <LogOut size={24} className="text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-center mb-2">Sign Out</h3>
            <p className="text-sm text-zinc-500 text-center mb-6">
              Are you sure you want to sign out of the admin panel?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-zinc-600 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={onLogout}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-500 rounded-xl hover:bg-red-600 transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 hover:border-zinc-300 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center group-hover:scale-105 transition-transform`}
                >
                  <stat.icon size={18} className={stat.color} />
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-semibold uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                {stat.label === "Revenue"
                  ? `₮${revenue.toLocaleString()}`
                  : stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Revenue Bar */}
        <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center">
                <TrendingUp size={18} className="text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Revenue Overview</h3>
                <p className="text-xs text-zinc-400">
                  {deliveredOrders.length} completed orders
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-emerald-600">
                ₮{revenue.toLocaleString()}
              </p>
              <p className="text-[11px] text-zinc-400">total revenue</p>
            </div>
          </div>

          {/* Mini progress bar showing status distribution */}
          {orders.length > 0 && (
            <div className="space-y-2">
              <div className="flex h-2 rounded-full overflow-hidden bg-zinc-100">
                {pendingOrders.length > 0 && (
                  <div
                    className="bg-amber-400 transition-all duration-500"
                    style={{
                      width: `${(pendingOrders.length / orders.length) * 100}%`,
                    }}
                  />
                )}
                {processingOrders.length > 0 && (
                  <div
                    className="bg-blue-400 transition-all duration-500"
                    style={{
                      width: `${(processingOrders.length / orders.length) * 100}%`,
                    }}
                  />
                )}
                {shippedOrders.length > 0 && (
                  <div
                    className="bg-indigo-400 transition-all duration-500"
                    style={{
                      width: `${(shippedOrders.length / orders.length) * 100}%`,
                    }}
                  />
                )}
                {deliveredOrders.length > 0 && (
                  <div
                    className="bg-emerald-400 transition-all duration-500"
                    style={{
                      width: `${(deliveredOrders.length / orders.length) * 100}%`,
                    }}
                  />
                )}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> Pending
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />{" "}
                  Processing
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-400" />{" "}
                  Shipped
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />{" "}
                  Delivered
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or order ID..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all bg-white"
            />
          </div>
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none w-full sm:w-44 px-4 py-2.5 pr-10 text-sm border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all bg-white cursor-pointer"
            >
              <option value="all">All Orders</option>
              <option value="awaiting_payment">Awaiting Payment</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
            />
          </div>
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <div className="relative">
              <Loader2 size={32} className="animate-spin text-zinc-200" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-zinc-900 rounded-full" />
              </div>
            </div>
            <p className="text-sm text-zinc-400 font-medium">
              Loading orders...
            </p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Package size={40} className="text-zinc-300" />
            </div>
            <p className="text-base font-semibold text-zinc-500 mb-1">
              No orders found
            </p>
            <p className="text-sm text-zinc-400">
              {search
                ? "Try a different search term"
                : "Orders will appear here once customers place them"}
            </p>
          </div>
        ) : (
          <div className="space-y-3 pb-8">
            <div className="flex items-center justify-between">
              <p className="text-sm text-zinc-500 font-medium">
                {filteredOrders.length} order
                {filteredOrders.length !== 1 ? "s" : ""}
                {filter !== "all" && ` • ${filter}`}
              </p>
            </div>

            {filteredOrders.map((order, index) => (
              <div
                key={order.id}
                onClick={() =>
                  setSelectedOrder(
                    selectedOrder?.id === order.id ? null : order,
                  )
                }
                className="group bg-white border border-zinc-200 rounded-xl hover:border-zinc-300 hover:shadow-lg transition-all duration-200 cursor-pointer"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="p-4 sm:p-5">
                  {/* Order Header (always visible) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-zinc-200/70 transition-colors">
                        <Package size={18} className="text-zinc-500" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-zinc-900 truncate">
                            {order.customer_name}
                          </p>
          {(order.status === "awaiting_payment" || order.status === "pending") && (
            <span className={`w-2 h-2 rounded-full animate-pulse shrink-0 ${order.status === "awaiting_payment" ? "bg-purple-400" : "bg-amber-400"}`} />
          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                          <span className="font-mono">
                            #{order.id.slice(0, 8)}
                          </span>
                          <span className="text-zinc-300">•</span>
                          <span>
                            {new Date(order.created_at).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                          <span className="text-zinc-300">•</span>
                          <span className="font-medium">
                            {order.items.length} item
                            {order.items.length !== 1 ? "s" : ""}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 ml-13 sm:ml-0">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          statusConfig[order.status].badge
                        }`}
                      >
                        {order.status.charAt(0).toUpperCase() +
                          order.status.slice(1)}
                      </span>
                      <span className="text-sm font-bold text-zinc-900 tabular-nums">
                        ₮{order.total.toLocaleString()}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-zinc-300 transition-transform duration-200 shrink-0 ${
                          selectedOrder?.id === order.id ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedOrder?.id === order.id && (
                    <div className="mt-5 pt-5 border-t border-zinc-100">
                      {/* Two-column customer & shipping */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="bg-zinc-50 rounded-xl p-4">
                          <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <Users size={14} />
                            Customer Details
                          </h4>
                          <div className="space-y-2.5">
                            <p className="text-sm font-semibold text-zinc-900">
                              {order.customer_name}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                              <Mail
                                size={14}
                                className="shrink-0 text-zinc-400"
                              />
                              <span className="truncate">
                                {order.customer_email}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                              <Phone
                                size={14}
                                className="shrink-0 text-zinc-400"
                              />
                              <span>{order.customer_phone}</span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-zinc-50 rounded-xl p-4">
                          <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <MapPin size={14} />
                            Shipping Address
                          </h4>
                          <div className="space-y-1.5">
                            <p className="text-sm text-zinc-900 font-medium">
                              {order.shipping_address}
                            </p>
                            <p className="text-sm text-zinc-500">
                              {order.city}, {order.state} {order.zip_code}
                            </p>
                            <p className="text-sm text-zinc-500">
                              {order.country}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="mt-5">
                        <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <Box size={14} />
                          Order Items ({order.items.length})
                        </h4>
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl hover:bg-zinc-100/70 transition-colors"
                            >
                              <div className="w-12 h-12 rounded-lg bg-zinc-100 overflow-hidden shrink-0 border border-zinc-200">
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
                                <p className="text-xs text-zinc-400 mt-0.5">
                                  Qty: {item.quantity} × ₮
                                  {item.price.toLocaleString()}
                                  {item.color && (
                                    <>
                                      {" "}
                                      <span className="text-zinc-300">
                                        •
                                      </span>{" "}
                                      {item.color}
                                    </>
                                  )}
                                  {item.connector && (
                                    <>
                                      {" "}
                                      <span className="text-zinc-300">
                                        •
                                      </span>{" "}
                                      {item.connector.toUpperCase()}
                                    </>
                                  )}
                                </p>
                              </div>
                              <p className="text-sm font-bold text-zinc-900 tabular-nums">
                                ₮{(item.price * item.quantity).toLocaleString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Totals */}
                      <div className="mt-5">
                        <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <CreditCard size={14} />
                          Order Summary
                        </h4>
                        <div className="bg-zinc-50 rounded-xl p-4 space-y-2">
                          <div className="flex justify-between text-sm text-zinc-500">
                            <span>Subtotal</span>
                            <span className="font-medium tabular-nums">
                              ₮{order.subtotal.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm text-zinc-500">
                            <span>Shipping</span>
                            <span className="font-medium">
                              {order.shipping === 0 ? (
                                <span className="text-emerald-600">Free</span>
                              ) : (
                                `₮${order.shipping.toLocaleString()}`
                              )}
                            </span>
                          </div>
                          {order.discount > 0 && (
                            <div className="flex justify-between text-sm text-emerald-600">
                              <span>Discount</span>
                              <span className="font-medium">
                                -₮{order.discount.toLocaleString()}
                              </span>
                            </div>
                          )}
                          <div className="flex justify-between text-sm font-bold text-zinc-900 pt-2 border-t border-zinc-200">
                            <span>Total</span>
                            <span className="tabular-nums">
                              ₮{order.total.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Notes */}
                      {order.notes && (
                        <div className="mt-5">
                          <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <FileText size={14} />
                            Notes
                          </h4>
                          <p className="text-sm text-zinc-600 bg-zinc-50 p-4 rounded-xl border border-zinc-100">
                            {order.notes}
                          </p>
                        </div>
                      )}

                      {/* Status Update */}
                      <div className="mt-5 pt-5 border-t border-zinc-100">
                        <h4 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-3">
                          Update Status
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {statusFlow.map((s) => {
                            const statusIdx = statusFlow.indexOf(s);
                            const currentIdx = statusFlow.indexOf(order.status);
                            const isPast = statusIdx <= currentIdx;
                            const isCurrent = s === order.status;

                            return (
                              <button
                                key={s}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateStatus(order.id, s);
                                }}
                                className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border transition-all ${
                                  isCurrent
                                    ? `${statusConfig[s].bg} ${statusConfig[s].text} ${statusConfig[s].border} ring-2 ring-black/5 shadow-sm`
                                    : isPast
                                      ? "bg-white text-zinc-400 border-zinc-200 hover:border-zinc-300"
                                      : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
                                }`}
                              >
                                {statusIcons[s]}
                                {statusConfig[s].label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const auth = sessionStorage.getItem("2go_admin_auth");
    if (auth === "true") {
      setAuthenticated(true);
    }
    setChecking(false);
  }, []);

  const handleLogin = async (password: string) => {
    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.success) {
      sessionStorage.setItem("2go_admin_auth", "true");
      setAuthenticated(true);
    } else {
      throw new Error("Wrong password");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("2go_admin_auth");
    setAuthenticated(false);
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="relative">
          <Loader2 size={32} className="animate-spin text-zinc-200" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 bg-zinc-900 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
