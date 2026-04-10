import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";

import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useTranslation } from "../../context/I18nContext";

const Bestsellers = () => {
  const { t } = useTranslation();

  return (
    <section
      className="py-24 lg:py-32 px-6 bg-background relative overflow-hidden"
      id="products"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/2 -skew-x-12 translate-x-1/4 pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block">
              {t("home.bestseller.tag")}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[0.95] text-foreground">
              {t("home.bestseller.title")} <br />
              <span className="text-muted-foreground">{t("home.bestseller.subtitle")}</span>
            </h2>
          </motion.div>

          <motion.button
            whileHover={{ x: 4 }}
            className="text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs flex items-center gap-2 shrink-0"
          >
            {t("nav.view_all")}{" "}
            <ArrowRight className="w-4 h-4 text-primary" />
          </motion.button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProductCard {...p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
