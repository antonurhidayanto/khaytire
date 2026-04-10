import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Star, ShoppingCart, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "../../context/CartContext";
import { type Product } from "../../data/products";

const ProductCard = (product: Product) => {
  const { id, name, brand, price, originalPrice, image, rating, tags, variants } = product;
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleProductClick = () => {
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      product,
      variant: variants[0],
      quantity: 1
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      onClick={handleProductClick}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/20 shadow-sm hover:shadow-xl dark:shadow-none transition-all duration-500 cursor-pointer"
    >
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="flex gap-1.5 px-5 pt-5 relative z-10">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 bg-muted text-muted-foreground rounded-full border border-border/50"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="relative h-52 flex items-center justify-center px-6 py-4">
        <motion.img
          src={image}
          alt={name}
          className="w-40 h-40 object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
          whileHover={{ rotate: 8, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          draggable={false}
        />
        <div className="absolute inset-0 m-auto w-28 h-28 bg-primary/8 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="px-5 pb-5 relative z-10">
        <div className="flex justify-between items-start mb-1.5">
          <div className="min-w-0">
            <p className="text-muted-foreground font-bold uppercase text-[9px] tracking-[0.2em] mb-0.5">
              {brand}
            </p>
            <h3 className="text-base font-heading text-foreground leading-tight uppercase group-hover:text-primary transition-colors duration-300 truncate">
              {name}
            </h3>
          </div>
          <motion.button
            whileHover={{ scale: 1.15 }}
            className="w-8 h-8 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors shrink-0 ml-2"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        <div className="flex items-center gap-0.5 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-3 h-3",
                i < rating
                  ? "text-amber-500 fill-amber-500"
                  : "text-muted fill-muted dark:text-zinc-800 dark:fill-zinc-800"
              )}
            />
          ))}
          <span className="text-muted-foreground text-[10px] ml-1.5 font-semibold">
            ({Math.floor(Math.random() * 200 + 50)})
          </span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            {originalPrice && (
              <span className="text-muted-foreground text-xs line-through block mb-0.5">
                Rp {originalPrice}
              </span>
            )}
            <span className="text-2xl font-heading text-foreground tracking-tight">
              Rp {price}
            </span>
          </div>

          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className={cn(
              "w-11 h-11 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300",
              isAdded 
                ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                : "bg-primary text-white shadow-primary/20 hover:shadow-primary/40"
            )}
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                >
                  <Check className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="cart"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <ShoppingCart className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

