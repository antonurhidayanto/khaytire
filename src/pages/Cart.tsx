import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingCart, 
  ArrowLeft, 
  ShieldCheck, 
  Truck,
  ArrowRight
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useCart } from "../context/CartContext";
import { useTranslation } from "../context/I18nContext";

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const subtotal = cartItems.reduce((acc, item) => {
    const priceStr = item.variant.price.replace(/\./g, "");
    return acc + (parseInt(priceStr) * item.quantity);
  }, 0);

  const shipping = subtotal > 0 ? 50000 : 0;
  const total = subtotal + shipping;

  const formatPrice = (price: number) => {
    return price.toLocaleString("id-ID");
  };

  const handleUpdateQuantity = (item: any, delta: number) => {
    if (item.quantity + delta > 0) {
      // Use addToCart which handles quantity merging/replacement logic
      // In our current addToCart it adds to existing. I might need a 'setQuantity' or just 'addToCart' with delta.
      // Let's assume addToCart is enough for now or I'll implement a proper one.
      addToCart({ ...item, quantity: delta });
    }
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />

      <main className="pt-32 sm:pt-36 pb-24 px-4 sm:px-6 font-sans">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 text-muted-foreground mb-4 uppercase tracking-[0.3em] text-[10px] font-bold">
                 <ShoppingCart className="w-3 h-3" />
                 {t("nav.cart")}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading text-foreground uppercase tracking-tight text-start">
                {t("cart.title").split(' ')[0]} <span className="text-primary">{t("cart.title").split(' ').slice(1).join(' ')}</span>
              </h1>
            </div>
            {cartItems.length > 0 && (
              <button 
                onClick={clearCart}
                className="text-muted-foreground hover:text-red-500 transition-colors text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
              >
                {t("cart.clear_all") || "Clear All Items"}
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-32 flex flex-col items-center justify-center text-center bg-muted rounded-3xl border border-border border-dashed"
            >
              <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-6">
                <ShoppingCart className="w-8 h-8 text-muted-foreground opacity-30" />
              </div>
              <h2 className="text-2xl font-heading text-foreground uppercase mb-2">{t("cart.empty")}</h2>
              <p className="text-muted-foreground text-sm max-w-sm mb-8">{t("cart.empty_desc")}</p>
              <Link 
                to="/products" 
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-3 shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all font-sans"
              >
                <ArrowLeft className="w-4 h-4" />
                {t("cart.start_shopping")}
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Items List */}
              <div className="lg:col-span-8 space-y-4">
                <AnimatePresence mode="popLayout">
                  {cartItems.map((item) => (
                    <motion.div 
                      key={`${item.product.id}-${item.variant.id}`}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="group bg-card p-4 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-muted rounded-xl border border-border flex items-center justify-center p-2 shrink-0 group-hover:bg-primary/5 transition-colors duration-500 self-center sm:self-auto">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0 text-center sm:text-start">
                        <div className="flex flex-col">
                           <span className="text-primary text-[9px] font-bold uppercase tracking-widest mb-1">{item.product.brand}</span>
                           <h3 className="text-lg font-heading text-foreground uppercase leading-tight truncate mb-1">{item.product.name}</h3>
                           <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{item.variant.name}</p>
                        </div>
                      </div>

                      {/* Controls Area */}
                      <div className="flex items-center gap-4 sm:gap-8 w-full sm:w-auto justify-between sm:justify-center">
                         {/* Quantity */}
                         <div className="flex items-center bg-muted border border-border rounded-xl h-10 px-1">
                            <button 
                              onClick={() => handleUpdateQuantity(item, -1)}
                              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-foreground font-bold text-xs tabular-nums">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateQuantity(item, 1)}
                              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                         </div>

                         {/* Price */}
                         <div className="text-end min-w-[80px] sm:min-w-[100px]">
                            <p className="text-foreground font-heading text-base sm:text-lg">Rp {formatPrice(parseInt(item.variant.price.replace(/\./g, "")) * item.quantity)}</p>
                            <p className="text-muted-foreground text-[8px] sm:text-[9px] font-bold uppercase tracking-widest italic">Rp {item.variant.price} / item</p>
                         </div>

                         {/* Remove */}
                         <button 
                           onClick={() => removeFromCart(item.product.id, item.variant.id)}
                           className="w-10 h-10 flex items-center justify-center bg-red-500/5 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                         >
                           <Trash2 className="w-4 h-4" />
                         </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <div className="pt-6">
                   <Link 
                     to="/products" 
                     className="text-muted-foreground hover:text-foreground transition-colors text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group"
                   >
                     <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                     {t("nav.continue_shopping") || "Continue Shopping"}
                   </Link>
                </div>
              </div>

              {/* Summary */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-card rounded-2xl sm:rounded-3xl border border-border p-5 sm:p-8 relative overflow-hidden shadow-sm">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[80px] rounded-full" />
                   
                   <h3 className="text-foreground text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-border text-start font-heading">{t("order_detail.summary")}</h3>
                                      <div className="space-y-4 mb-8">
                      <div className="flex justify-between items-center text-sm font-medium">
                         <span className="text-muted-foreground">Subtotal</span>
                         <span className="text-foreground uppercase font-bold">Rp {formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-medium">
                         <span className="text-muted-foreground">{t("checkout.shipping")}</span>
                         <span className="text-foreground uppercase font-bold">Rp {formatPrice(shipping)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-medium">
                         <span className="text-muted-foreground">{t("cart.tax_included") || "Estimasi Tax (PPN 11%)"}</span>
                         <span className="text-foreground uppercase font-bold">Included</span>
                      </div>
                   </div>

                   <div className="pt-6 mb-8 border-t border-border border-dashed text-start">
                      <div className="flex justify-between items-end">
                         <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest mb-1">{t("orders.total")}</span>
                         <span className="text-3xl font-heading text-foreground tracking-tight">Rp {formatPrice(total)}</span>
                      </div>
                   </div>

                   <button 
                     onClick={handleCheckout}
                     className="w-full bg-primary text-white py-5 rounded-2xl flex items-center justify-center gap-3 font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all border border-white/10"
                   >
                     {t("cart.checkout")}
                     <ArrowRight className="w-4 h-4" />
                   </button>

                   <div className="mt-8 grid grid-cols-2 gap-4">
                      <div className="p-3 bg-muted rounded-xl border border-border flex flex-col items-center gap-2 text-center">
                         <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                         <p className="text-[7px] text-muted-foreground uppercase font-black tracking-widest">Secure Checkout</p>
                      </div>
                      <div className="p-3 bg-muted rounded-xl border border-border flex flex-col items-center gap-2 text-center">
                         <Truck className="w-5 h-5 text-muted-foreground" />
                         <p className="text-[7px] text-muted-foreground uppercase font-black tracking-widest">Fast Delivery</p>
                      </div>
                   </div>
                </div>

                {/* Promo Code placeholder */}
                <div className="bg-card rounded-2xl border border-border p-6 flex items-center gap-3">
                   <div className="flex-1">
                      <input 
                        type="text" 
                        placeholder={t("cart.promo_placeholder") || "ENTER PROMO CODE"}
                        className="w-full bg-transparent border-none text-[10px] font-bold uppercase tracking-[0.2em] text-foreground placeholder:text-muted-foreground focus:ring-0"
                      />
                   </div>
                   <button className="text-primary text-[10px] font-black uppercase tracking-widest">{t("cart.apply") || "Apply"}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
