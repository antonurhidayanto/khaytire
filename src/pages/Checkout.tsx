import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  PackageCheck,
  MapPin,
  Phone,
  User,
  CheckCircle2,
  AlertCircle,
  Loader2
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useCart } from "../context/CartContext";
import { 
  type ShippingDetails, 
  type CourierOption, 
  type PaymentMethod, 
  type OrderRequest,
  type OrderItem
} from "../types/order";
import { OrderService } from "../services/orderService";
import { cn } from "@/lib/utils";

const couriers: CourierOption[] = [
  { id: "top-std", name: "TIKI", service: "Reguler", price: 15000, estimatedDays: "2-3 Hari" },
  { id: "jne-reg", name: "JNE", service: "Reguler", price: 18000, estimatedDays: "1-2 Hari" },
  { id: "jnt-exp", name: "J&T", service: "Express", price: 25000, estimatedDays: "Diterima Besok" },
  { id: "gosend-instant", name: "GoSend", service: "Instant", price: 45000, estimatedDays: "3 Jam Selesai" },
];

const paymentMethods: PaymentMethod[] = [
  { id: "bca-va", name: "BCA Virtual Account", provider: "Bank BCA" },
  { id: "mandiri-va", name: "Mandiri Virtual Account", provider: "Bank Mandiri" },
  { id: "qris", name: "QRIS", provider: "Gopay, OVO, Dana, ShopeePay" },
];

const Checkout = () => {
  const { cartItems, checkoutItem, clearCart } = useCart();
  const navigate = useNavigate();

  // Determine which items we are checking out
  const itemsToProcess = checkoutItem ? [checkoutItem] : cartItems;

  // Form State
  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: "",
    phoneNumber: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  const [selectedCourier, setSelectedCourier] = useState<CourierOption | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground px-6 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/20"
        >
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>
        <h2 className="text-3xl font-heading mb-4 uppercase tracking-tight text-foreground">Pesanan Berhasil!</h2>
        <p className="text-muted-foreground mb-2 max-w-sm font-medium">Nomor ID Pesanan Anda:</p>
        <p className="text-foreground font-mono bg-muted px-4 py-2 rounded-lg border border-border mb-10 text-xl tracking-widest">{orderSuccess}</p>
        <div className="flex flex-col sm:flex-row gap-4 font-sans">
           <Link to="/products" className="px-8 py-4 bg-muted text-foreground font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-border transition-colors border border-border">
             Lanjut Belanja
           </Link>
           <Link to="/" className="px-8 py-4 bg-primary text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20">
             Ke Halaman Utama
           </Link>
        </div>
      </div>
    );
  }

  if (itemsToProcess.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground px-6 text-center">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6 border border-border">
          <PackageCheck className="w-8 h-8 text-muted-foreground opacity-30" />
        </div>
        <h2 className="text-2xl font-heading mb-4 uppercase tracking-tight text-foreground">Checkout Kosong</h2>
        <p className="text-muted-foreground mb-8 max-w-xs font-medium">Silakan pilih produk ban terbaik Anda melalui katalog produk.</p>
        <Link to="/products" className="px-8 py-4 bg-primary text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-xl shadow-primary/20 font-sans">
          Mulai Belanja
        </Link>
      </div>
    );
  }

  const subtotal = itemsToProcess.reduce((sum, item) => {
    return sum + (parseInt(item.variant.price.replace(/\./g, '')) * item.quantity);
  }, 0);

  const shippingCost = selectedCourier?.price || 0;
  const total = subtotal + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setShipping(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    return (
      shipping.fullName && 
      shipping.phoneNumber && 
      shipping.address && 
      selectedCourier && 
      selectedPayment
    );
  };

  const handleSubmit = async () => {
    if (!isFormValid()) return;

    setIsSubmitting(true);

    const orderRequest: OrderRequest = {
      customerDetails: shipping,
      items: itemsToProcess.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        variantId: item.variant.id,
        variantName: item.variant.name,
        price: parseInt(item.variant.price.replace(/\./g, '')),
        quantity: item.quantity,
        image: item.product.image
      })),
      courier: {
        id: selectedCourier!.id,
        name: `${selectedCourier!.name} (${selectedCourier!.service})`,
        price: selectedCourier!.price
      },
      paymentMethod: {
        id: selectedPayment!.id,
        name: selectedPayment!.name
      },
      subtotal,
      shippingCost,
      totalAmount: total,
      orderDate: new Date().toISOString(),
      status: "PENDING"
    };

    try {
      const response = await OrderService.createOrder(orderRequest);
      if (response.success) {
        setOrderSuccess(response.orderId);
        clearCart();
      }
    } catch (error) {
      console.error("Order submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <Navbar />

      <main className="pt-32 sm:pt-36 pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <button 
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors uppercase text-[9px] sm:text-[10px] font-black tracking-widest"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Kembali
            </button>
            <h1 className="text-xl sm:text-2xl font-heading text-foreground uppercase tracking-tight">Checkout</h1>
            <div className="w-10 sm:w-20" /> 
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            {/* Left: Forms */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Shipping Form */}
              <section className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                     <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-foreground">Informasi Pengiriman</h2>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">Tujuan Pesanan Anda</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2 mb-1">
                      <User className="w-3 h-3" /> Nama Lengkap
                    </label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={shipping.fullName}
                      onChange={handleInputChange}
                      placeholder="Contoh: Anton Hidayanto"
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2 mb-1">
                      <Phone className="w-3 h-3" /> Nomor Handphone (WA)
                    </label>
                    <input 
                      type="tel" 
                      name="phoneNumber"
                      value={shipping.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="0812xxxxxxx"
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2 mb-1">
                      <MapPin className="w-3 h-3" /> Alamat Lengkap & Patokan
                    </label>
                    <textarea 
                      name="address"
                      value={shipping.address}
                      onChange={handleInputChange}
                      placeholder="Jl. Raya Khaytire No. 1, Dekat Indomaret..."
                      rows={3}
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <input 
                      type="text" 
                      name="city"
                      value={shipping.city}
                      onChange={handleInputChange}
                      placeholder="Kota / Kab"
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <input 
                      type="text" 
                      name="postalCode"
                      value={shipping.postalCode}
                      onChange={handleInputChange}
                      placeholder="Kode Pos"
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all"
                    />
                  </div>
                </div>
              </section>

              {/* Courier Selection */}
              <section className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-sm backdrop-blur-sm">
                 <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xs font-black uppercase tracking-[0.2em] text-foreground">Pilih Jasa Pengiriman</h2>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">Pilih yang paling sesuai</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {couriers.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCourier(c)}
                         className={cn(
                          "p-4 rounded-xl border text-start transition-all duration-300 relative group overflow-hidden",
                          selectedCourier?.id === c.id
                            ? "bg-primary/5 border-primary shadow-sm shadow-primary/10"
                            : "bg-card border-border hover:bg-muted"
                        )}
                      >
                         {selectedCourier?.id === c.id && (
                           <div className="absolute top-3 right-3">
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                           </div>
                         )}
                         <h4 className="text-foreground text-sm font-black uppercase tracking-[0.1em] mb-1">{c.name}</h4>
                         <p className="text-muted-foreground text-[9px] font-bold uppercase tracking-widest mb-2 italic">{c.service}</p>
                         <div className="flex items-end justify-between">
                            <span className="text-primary font-heading text-lg">Rp {c.price.toLocaleString('id-ID')}</span>
                            <span className="text-muted-foreground opacity-50 text-[9px] font-black uppercase tracking-widest mb-1">{c.estimatedDays}</span>
                         </div>
                      </button>
                    ))}
                  </div>
              </section>

              {/* Payment Method */}
              <section className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-sm backdrop-blur-sm">
                 <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                      <CreditCard className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xs font-black uppercase tracking-[0.2em] text-foreground">Metode Pembayaran</h2>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">Aman & Terpercaya</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {paymentMethods.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPayment(p)}
                        className={cn(
                          "w-full p-4 rounded-xl border flex items-center gap-4 transition-all duration-300",
                          selectedPayment?.id === p.id
                             ? "bg-primary/5 border-primary shadow-sm shadow-primary/10"
                             : "bg-card border-border hover:bg-muted font-sans font-bold uppercase tracking-widest text-[10px] opacity-70 transition-all duration-300"
                        )}
                      >
                         <div className={cn(
                           "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                           selectedPayment?.id === p.id ? "border-primary" : "border-border"
                         )}>
                           {selectedPayment?.id === p.id && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                         </div>
                         <div className="text-start">
                            <h4 className="text-foreground text-sm font-bold">{p.name}</h4>
                            <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{p.provider}</p>
                         </div>
                      </button>
                    ))}
                  </div>
              </section>
            </div>

            {/* Right: Summary Container */}
            <div className="lg:col-span-5">
               <div className="sticky top-10 sm:top-28 space-y-6">
                  {/* Order Items List */}
                  <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl dark:shadow-none">
                    <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                      <PackageCheck className="w-5 h-5 text-primary" />
                      <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground">Keranjang Anda</h3>
                    </div>

                    <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                       {itemsToProcess.map((item) => (
                         <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-4">
                            <div className="w-16 h-16 bg-muted rounded-lg border border-border p-2 flex items-center justify-center shrink-0">
                               <img src={item.product.image} alt={item.product.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1 min-w-0">
                               <h4 className="text-foreground">{item.product.name}</h4>
                               <p className="text-muted-foreground text-[9px] font-bold uppercase tracking-widest mb-1">{item.variant.name}</p>
                               <div className="flex justify-between items-center">
                                  <span className="text-muted-foreground text-[10px] font-bold">x{item.quantity}</span>
                                  <span className="text-primary font-heading text-sm">Rp {item.variant.price}</span>
                               </div>
                            </div>
                         </div>
                       ))}
                    </div>

                     <div className="space-y-4 pt-4 border-t border-border">
                      <div className="flex justify-between text-xs text-muted-foreground uppercase font-black tracking-widest">
                        <span>Subtotal Produk</span>
                        <span className="text-foreground font-bold">Rp {subtotal.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground uppercase font-black tracking-widest">
                        <span>Biaya Pengiriman</span>
                        <span className={cn("transition-all", selectedCourier ? "text-primary font-bold" : "text-muted-foreground animate-pulse font-bold")}>
                          {selectedCourier ? `Rp ${selectedCourier.price.toLocaleString('id-ID')}` : "PILIH KURIR"}
                        </span>
                      </div>
                      
                      <div className="pt-6 my-4 border-t border-border border-dashed">
                        <div className="flex justify-between items-end">
                          <span className="text-foreground text-[11px] font-black uppercase tracking-[0.2em] mb-1">Total Checkout</span>
                          <span className="text-3xl font-heading text-primary tracking-tight">Rp {total.toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 mt-8">
                       <AnimatePresence>
                          {!isFormValid() && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex items-start gap-3 mb-2"
                            >
                               <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                               <p className="text-[10px] text-muted-foreground font-bold leading-relaxed">Harap lengkapi alamat, pilih kurir, dan metode pembayaran untuk melanjutkan.</p>
                            </motion.div>
                          )}
                       </AnimatePresence>

                       <motion.button 
                        disabled={!isFormValid() || isSubmitting}
                        onClick={handleSubmit}
                        whileHover={isFormValid() ? { scale: 1.02 } : {}}
                        whileTap={isFormValid() ? { scale: 0.98 } : {}}
                        className={cn(
                          "w-full h-16 rounded-xl flex items-center justify-center gap-3 font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/10 transition-all duration-300",
                          isFormValid() && !isSubmitting
                             ? "bg-primary text-white hover:bg-red-600 cursor-pointer"
                             : "bg-muted text-muted-foreground cursor-not-allowed"
                        )}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Memproses Pesanan...
                          </>
                        ) : (
                          <>
                            Selesaikan Pembayaran <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                      
                       <div className="flex items-center justify-center gap-6 mt-6">
                        <div className="flex flex-col items-center gap-1.5 grayscale opacity-40">
                          <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                          <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">Safe SSL Checkout</span>
                        </div>
                        <div className="w-px h-6 bg-border" />
                        <div className="flex flex-col items-center gap-1.5">
                           <div className="flex gap-2">
                              <div className="w-8 h-4 bg-muted rounded sm" />
                              <div className="w-8 h-4 bg-muted rounded sm" />
                              <div className="w-8 h-4 bg-muted rounded sm" />
                           </div>
                           <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground opacity-50">Merchant Terverifikasi</span>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
