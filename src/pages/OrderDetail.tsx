import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  Package, 
  Truck, 
  CreditCard, 
  MapPin, 
  CheckCircle2, 
  Clock,
  ArrowRight,
  ShieldCheck,
  Phone,
  User,
  ExternalLink,
  Loader2
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { OrderService } from "../services/orderService";
import { useTranslation } from "../context/I18nContext";
import { cn } from "@/lib/utils";

const OrderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      try {
        const data = await OrderService.getOrderById(id);
        setOrder(data);
      } catch (error) {
        console.error("Failed to fetch order", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const handleCompleteOrder = async () => {
    if (!id || !order) return;
    setIsUpdating(true);
    try {
      const success = await OrderService.updateOrderStatus(id, "COMPLETED");
      if (success) {
        setOrder({ ...order, status: "COMPLETED" });
      }
    } catch (error) {
      console.error("Failed to update order", error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground px-6 text-center">
        <h2 className="text-2xl font-heading mb-4 uppercase tracking-tight">{t("products.not_found")}</h2>
        <Link to="/orders" className="text-primary uppercase text-xs font-black tracking-widest">
          {t("order_detail.back")}
        </Link>
      </div>
    );
  }

  const isCompleted = order.status === "COMPLETED";

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main className="pt-32 sm:pt-40 pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
            <div className="space-y-4 text-start">
              <button 
                onClick={() => navigate("/orders")}
                className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors uppercase text-[10px] font-black tracking-widest"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t("order_detail.back")}
              </button>
              <div className="flex flex-wrap items-center gap-4">
                 <h1 className="text-2xl sm:text-3xl font-heading uppercase tracking-tight text-foreground">#{order.orderId || order.id}</h1>
                 <div className={cn(
                   "px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest flex items-center gap-2",
                   isCompleted ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                 )}>
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {isCompleted ? t("orders.status.completed") : t("orders.status.pending")}
                 </div>
              </div>
              <p className="text-muted-foreground text-xs flex items-center gap-2">
                 <Clock className="w-3.5 h-3.5" /> {new Date(order.orderDate).toLocaleString()}
              </p>
            </div>

            {!isCompleted && (
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCompleteOrder}
                disabled={isUpdating}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-emerald-600/20 transition-all font-sans"
              >
                {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                {t("order_detail.complete_order")}
              </motion.button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left: Info Sections */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Items Summary */}
              <section className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 sm:p-8 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-primary" />
                    <h2 className="text-xs font-black uppercase tracking-widest text-foreground">{t("order_detail.summary")}</h2>
                  </div>
                  <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{order.items?.length} Items</span>
                </div>
                <div className="divide-y divide-border px-6 sm:px-8">
                  {order.items?.map((item: any, i: number) => (
                    <div key={i} className="py-6 flex gap-6">
                      <div className="w-20 h-20 bg-muted border border-border p-3 flex items-center justify-center shrink-0">
                        <img src={item.image} alt="" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                           <div className="text-start">
                              <h4 className="text-foreground text-sm font-black uppercase tracking-tight leading-tight mb-1">{item.productName}</h4>
                              <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{item.variantName}</p>
                           </div>
                           <p className="text-foreground font-heading text-base">Rp {item.price.toLocaleString('id-ID')}</p>
                        </div>
                        <p className="text-muted-foreground text-[10px] font-bold text-start">Qty: <span className="text-foreground">{item.quantity}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
                 <div className="bg-muted p-6 sm:p-8 space-y-4 text-start">
                  <div className="flex justify-between text-xs text-muted-foreground uppercase font-black tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-foreground font-bold">Rp {order.subtotal?.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground uppercase font-black tracking-widest">
                    <span>{t("checkout.shipping")} ({order.courier?.name})</span>
                    <span className="text-foreground font-bold">Rp {order.shippingCost?.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="pt-4 border-t border-border flex justify-between items-baseline">
                    <span className="text-foreground text-xs font-black uppercase tracking-widest">{t("orders.total")}</span>
                    <span className="text-2xl font-heading text-primary">Rp {order.totalAmount?.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </section>

               {/* Courier Tracking Stub */}
              <section className="bg-card border border-border rounded-2xl p-6 sm:p-8 flex items-center justify-between gap-6 shadow-sm">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                       <Truck className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-start">
                       <p className="text-muted-foreground text-[9px] font-black uppercase tracking-widest mb-1 italic">{t("order_detail.resi")}</p>
                       <p className="text-foreground font-mono text-sm tracking-widest uppercase">KHAY-{order.id?.split('-')[1] || "TRACKING"}</p>
                    </div>
                 </div>
                 <button className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                    {t("order_detail.track")} <ExternalLink className="w-3 h-3" />
                 </button>
              </section>
            </div>

            {/* Right: Customer & Payment Details */}
            <div className="space-y-6">
              
              {/* Shipping Address */}
              <section className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl dark:shadow-none">
                 <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                    <MapPin className="w-4 h-4 text-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-foreground">{t("order_detail.shipping_info")}</h3>
                 </div>
                 <div className="space-y-4 text-start">
                    <div className="flex gap-3">
                       <User className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                       <div>
                          <p className="text-foreground text-sm font-bold truncate">{order.customerDetails?.fullName}</p>
                          <p className="text-muted-foreground text-[10px] font-medium">{order.customerDetails?.phoneNumber}</p>
                       </div>
                    </div>
                    <div className="flex gap-3">
                       <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                       <div className="space-y-1">
                          <p className="text-muted-foreground text-xs leading-relaxed">{order.customerDetails?.address}</p>
                          <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">{order.customerDetails?.city}, {order.customerDetails?.postalCode}</p>
                       </div>
                    </div>
                 </div>
              </section>

              {/* Payment Details */}
              <section className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl dark:shadow-none">
                 <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                    <CreditCard className="w-4 h-4 text-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-foreground">{t("order_detail.payment_info")}</h3>
                 </div>
                 <div className="space-y-3 text-start">
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-muted-foreground">Method</span>
                       <span className="text-foreground font-bold">{order.paymentMethod?.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-muted-foreground">Status</span>
                       <span className="text-emerald-500 font-black tracking-widest uppercase text-[9px]">LUNAS</span> 
                    </div>
                 </div>
                 <div className="mt-6 pt-6 border-t border-border flex flex-col items-center gap-4">
                    <div className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                       <ShieldCheck className="w-3.5 h-3.5" />
                       Verified Payment
                    </div>
                 </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderDetail;
