import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  ArrowLeft,
  ShoppingBag,
  Calendar,
  Wallet
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { OrderService } from "../services/orderService";
import { type OrderRequest } from "../types/order";
import { useTranslation } from "../context/I18nContext";

const Orders = () => {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await OrderService.getOrders();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "CANCELLED":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      default:
        return <Clock className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main className="pt-32 sm:pt-40 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                <ShoppingBag className="w-3.5 h-3.5" />
                {t("nav.orders")}
              </div>
              <h1 className="text-4xl sm:text-5xl font-heading uppercase tracking-tight text-foreground">
                {t("orders.title")}
              </h1>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-muted rounded-2xl animate-pulse border border-border" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="py-20 text-center bg-muted rounded-3xl border border-border border-dashed">
              <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-8 h-8 text-muted-foreground opacity-30" />
              </div>
              <h2 className="text-xl font-heading uppercase mb-2 text-foreground">{t("orders.empty")}</h2>
              <Link 
                to="/products" 
                className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest hover:gap-4 transition-all"
              >
                {t("orders.start_shopping")} <ArrowLeft className="w-4 h-4 rotate-180" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {orders.map((order, idx) => (
                  <motion.div
                    key={order.id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link 
                      to={`/orders/${order.id || order.orderId}`}
                      className="group block bg-card border border-border hover:border-primary/50 p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-md transition-all font-sans"
                    >
                      <div className="flex flex-col sm:flex-row gap-6">
                        {/* Order Summary Info */}
                        <div className="flex-1 space-y-4">
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <span className="bg-muted px-3 py-1.5 rounded-lg border border-border text-[10px] font-mono text-muted-foreground">
                                   #{order.orderId || order.id}
                                </span>
                                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-wider ${getStatusStyle(order.status)}`}>
                                   {getStatusIcon(order.status)}
                                   {order.status === "COMPLETED" ? t("orders.status.completed") : t("orders.status.pending")}
                                </div>
                             </div>
                             <span className="text-[10px] text-muted-foreground flex items-center gap-1.5">
                                <Calendar className="w-3 h-3" />
                                {new Date(order.orderDate).toLocaleDateString()}
                             </span>
                          </div>

                          <div className="flex items-center gap-4">
                             <div className="flex -space-x-3 overflow-hidden">
                                {order.items?.map((item: any, i: number) => (
                                   <div key={i} className="w-10 h-10 bg-muted border border-border p-1.5 shrink-0">
                                      <img src={item.image} alt="" className="w-full h-full object-contain" />
                                   </div>
                                ))}
                             </div>
                             <div className="flex-1 min-w-0">
                                <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest truncate">
                                   {order.items?.length || 0} Item(s) • {order.items?.[0]?.productName} {order.items?.length > 1 ? "..." : ""}
                                </p>
                             </div>
                          </div>
                        </div>

                        {/* Price Area */}
                        <div className="sm:border-l border-border sm:pl-8 flex sm:flex-col justify-between items-center sm:items-end gap-4">
                           <div className="text-start sm:text-end">
                              <p className="text-muted-foreground text-[9px] font-black uppercase tracking-widest mb-1">{t("orders.total")}</p>
                              <p className="text-foreground font-heading text-xl">Rp {order.totalAmount?.toLocaleString('id-ID')}</p>
                           </div>
                           <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all text-[10px] font-black uppercase tracking-widest">
                              {t("orders.view_detail")}
                              <ChevronRight className="w-4 h-4" />
                           </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

           {/* Trust Footer */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-border">
             <div className="flex items-center gap-4 grayscale opacity-40">
                <Wallet className="w-6 h-6 text-muted-foreground" />
                <span className="text-[9px] font-black uppercase tracking-widest leading-relaxed text-muted-foreground">Secure Payments Hub</span>
             </div>
             <div className="flex items-center gap-4 grayscale opacity-40">
                <CheckCircle2 className="w-6 h-6 text-muted-foreground" />
                <span className="text-[9px] font-black uppercase tracking-widest leading-relaxed text-muted-foreground">Genuine Parts Only</span>
             </div>
             <div className="flex items-center gap-4 grayscale opacity-40">
                <Package className="w-6 h-6 text-muted-foreground" />
                <span className="text-[9px] font-black uppercase tracking-widest leading-relaxed text-muted-foreground">24/7 Support Active</span>
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Orders;
