import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Plus, 
  Minus, 
  ShoppingCart,
  Zap,
  CheckCircle2,
  Package,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { products, type Product, type Variant } from "../data/products";
import TireViewer from "../components/home/3DTire";
import ProductCard from "../components/home/ProductCard";
import { useCart } from "../context/CartContext";
import { useTranslation } from "../context/I18nContext";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCheckoutItem, addToCart } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specs">("description");
  const [showCartFeedback, setShowCartFeedback] = useState(false);

  useEffect(() => {
    const found = products.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      setSelectedVariant(found.variants[0]);
      setActiveGalleryIndex(0);
    }
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (product && selectedVariant) {
      addToCart({
        product,
        variant: selectedVariant,
        quantity
      });
      setShowCartFeedback(true);
      setTimeout(() => setShowCartFeedback(false), 3000);
    }
  };

  const handleBuyNow = () => {
    if (product && selectedVariant) {
      setCheckoutItem({
        product,
        variant: selectedVariant,
        quantity
      });
      navigate("/checkout");
    }
  };

  if (!product || !selectedVariant) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground">
        <h2 className="text-2xl font-heading mb-4 text-foreground uppercase">Product Not Found</h2>
        <Link to="/" className="text-primary hover:underline font-bold">Return Home</Link>
      </div>
    );
  }

  const { language, t } = useTranslation();

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.tags.some(t => product.tags.includes(t))))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <Navbar />

      <main className="pt-32 sm:pt-36 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground mb-6 sm:mb-10 overflow-x-auto">
            <Link to="/" className="hover:text-foreground transition-colors shrink-0">{t("nav.home")}</Link>
            <span className="w-1 h-1 bg-border rounded-full shrink-0" />
            <Link to="/products" className="hover:text-foreground transition-colors shrink-0">{t("nav.products")}</Link>
            <span className="w-1 h-1 bg-border rounded-full shrink-0" />
            <span className="text-foreground font-bold truncate">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-20 items-start">
            {/* Left Column: Interactive Viewer & Gallery - SLIGHTLY SMALLER */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative aspect-square sm:aspect-video lg:aspect-square max-h-[400px] sm:max-h-[500px] bg-card rounded-2xl sm:rounded-3xl border border-border shadow-sm overflow-hidden flex items-center justify-center group text-center px-4">
                <div className="absolute inset-0 bg-linear-to-b from-primary/5 to-transparent pointer-events-none" />
                
                <AnimatePresence mode="wait">
                  {activeGalleryIndex === 0 ? (
                    <motion.div 
                      key="3d-viewer"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full p-4 sm:p-8"
                    >
                      <TireViewer />
                    </motion.div>
                  ) : (
                    <motion.div 
                      key={`image-${activeGalleryIndex}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      className="w-full h-full p-12 flex items-center justify-center"
                    >
                      <img 
                        src={product.gallery[activeGalleryIndex]} 
                        alt={product.name} 
                        className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Badge Overlay */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  {product.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-card border border-border text-[9px] text-muted-foreground font-bold uppercase tracking-widest rounded-md shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Thumbnails - Now roughly matches the height of the info col up to warranty */}
              <div className="grid grid-cols-4 gap-4">
                {product.gallery.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveGalleryIndex(idx)}
                    className={`aspect-square rounded-2xl border transition-all relative overflow-hidden group ${activeGalleryIndex === idx ? 'border-primary bg-primary/5 shadow-sm' : 'border-border bg-muted hover:border-muted-foreground text-foreground'}`}
                  >
                    <img src={img} alt={`${product.name} gallery ${idx}`} className={`w-full h-full object-contain p-2 transition-all duration-500 ${activeGalleryIndex === idx ? 'opacity-100 scale-90' : 'opacity-40 group-hover:opacity-100 scale-100 group-hover:scale-95'}`} />
                    {idx === 0 && (
                       <div className="absolute inset-0 bg-primary/5 flex items-center justify-center pointer-events-none">
                          <RotateCcw className="w-5 h-5 text-primary opacity-30" />
                       </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Product Info & Purchase */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3 text-start">
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] block"
                  >
                    {product.brand} – {product.specs.madeIn}
                  </motion.span>
                  <span className="text-muted-foreground text-[9px] font-bold uppercase tracking-widest">Original Licensed</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-heading text-foreground leading-tight uppercase mb-4 text-start">
                  {product.name}
                </h1>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < product.rating ? 'text-amber-500 fill-amber-500' : 'text-border fill-border'}`} />
                    ))}
                    <span className="text-muted-foreground text-xs ml-2 font-medium">({product.reviews} Reviews)</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest">
                        <Package className="w-3.5 h-3.5" />
                        {t("product.stock")}: {product.stock}
                     </div>
                     <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                     <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t("product.available")}
                     </div>
                  </div>
                </div>
              </div>

              <div className="mb-6 p-6 bg-muted rounded-2xl border border-border">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-baseline gap-3">
                      <span className="text-4xl font-heading text-foreground tracking-tight">Rp {selectedVariant.price}</span>
                      {product.originalPrice && (
                        <span className="text-muted-foreground text-lg line-through font-medium">Rp {product.originalPrice}</span>
                      )}
                   </div>
                </div>
                <p className="text-muted-foreground text-[10px] leading-relaxed italic opacity-80">*Harga dapat berubah sesuai dengan varian paket yang dipilih.</p>
              </div>

              {/* Variants */}
              <div className="mb-6 sm:mb-8">
                <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest mb-3 sm:mb-4">{t("product.options")}:</p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSelectedVariant(v);
                      }}
                      className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all text-start sm:text-center ${
                        selectedVariant?.id === v.id
                          ? "bg-primary/5 border-primary text-primary shadow-sm"
                          : "bg-card border-border text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Purchase Controls - RESPONSIVE HORIZONTAL LAYOUT */}
              <div className="space-y-4 mb-8 sm:mb-10">
                <div className="flex items-center gap-2 sm:gap-3">
                   {/* Quantity Control */}
                  <div className="flex items-center bg-muted border border-border rounded-xl h-12 sm:h-14 px-1 sm:px-2">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 sm:w-10 text-center text-foreground font-bold tabular-nums text-sm">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Add to Cart Icon Button */}
                  <motion.button 
                    onClick={handleAddToCart}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      "w-12 h-12 sm:w-14 sm:h-14 rounded-xl border flex items-center justify-center transition-all duration-300 shadow-xl dark:shadow-none shrink-0",
                      showCartFeedback 
                        ? "bg-emerald-500 border-emerald-500 text-white" 
                        : "bg-muted border-border text-foreground hover:bg-border"
                    )}
                  >
                    <AnimatePresence mode="wait">
                      {showCartFeedback ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="cart"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {/* Buy Now Primary CTA */}
                  <motion.button 
                   onClick={handleBuyNow}
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                   className="flex-1 h-12 sm:h-14 bg-primary text-white rounded-xl flex items-center justify-center gap-2 sm:gap-3 font-black text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all border border-primary/20"
                  >
                    <Zap className="w-4 h-4 fill-white" />
                    {t("product.buy_now")}
                  </motion.button>
                </div>
              </div>


              {/* Key Trust Badges - Thumbnails in col-span-6 should align with this row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-border pt-4 sm:pt-6 pb-2">
                {[
                  { icon: ShieldCheck, label: t("product.warranty") },
                  { icon: Truck, label: t("product.shipping_trust") },
                  { icon: RotateCcw, label: t("product.returns_trust") },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 text-center">
                    <div className="w-9 h-9 bg-muted rounded-full flex items-center justify-center border border-border">
                      <item.icon className="w-4.5 h-4.5 text-muted-foreground" />
                    </div>
                    <span className="text-[7.5px] text-muted-foreground uppercase font-black tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-24 space-y-24">
             {/* Product Info (Tabs) */}
             <div className="max-w-4xl">
                <div className="flex gap-10 border-b border-border mb-10">
                  {["description", "specs"].map((tab) => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`pb-5 text-xs font-bold uppercase tracking-[0.3em] transition-all relative ${activeTab === tab ? 'text-foreground' : 'text-muted-foreground'}`}
                    >
                      {t(`product.${tab}_tab`)}
                      {activeTab === tab && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "description" ? (
                    <motion.div 
                      key="desc"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-muted-foreground space-y-4 leading-relaxed text-sm sm:text-base lg:text-lg"
                    >
                      <p>{language === 'en' ? product.descriptionEn : product.description}</p>
                      <p>{t("product.desc_text", { name: product.name, brand: product.brand })}</p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="specs"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12"
                    >
                      {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center border-b border-border pb-4">
                          <span className="text-muted-foreground uppercase text-[10px] font-bold tracking-widest">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-foreground font-medium">{value}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>

             {/* Horizontal Related Products Section */}
              <div className="pt-24 border-t border-border">
                <div className="flex items-end justify-between mb-12">
                   <div>
                      <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-2">{t("home.promo.tag")}</h4>
                      <h3 className="text-3xl font-heading text-foreground uppercase tracking-tight">{t("product.related")}</h3>
                   </div>
                   <Link to="/" className="text-muted-foreground hover:text-foreground text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-colors border-b border-border pb-1">
                     {t("product.explore_all")} <ArrowRight className="w-3.5 h-3.5" />
                   </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                   {relatedProducts.map((p) => (
                      <ProductCard key={p.id} {...p} />
                   ))}
                </div>
             </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modern Cart Feedback Toast */}
      <AnimatePresence>
        {showCartFeedback && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 sm:bottom-10 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-50 bg-card border border-border px-5 sm:px-8 py-4 sm:py-5 rounded-2xl shadow-2xl dark:shadow-none flex items-center gap-3 sm:gap-4 backdrop-blur-xl"
          >
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-foreground text-sm font-bold uppercase tracking-widest mb-0.5">{t("product.added_success")}</p>
              <p className="text-muted-foreground text-[10px] font-medium uppercase tracking-widest">{t("product.added_desc")}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


export default ProductDetail;
