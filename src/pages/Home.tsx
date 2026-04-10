import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import TireFinder from "../components/home/TireFinder";
import Bestsellers from "../components/home/Bestsellers";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";
import { Shield, Truck, RotateCcw, Headphones } from "lucide-react";
import { useTranslation } from "../context/I18nContext";

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <Navbar />

      <main>
        {/* Hero */}
        <Hero />

        {/* Tire Finder */}
        <TireFinder />

        {/* Trust Badges */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Truck,
                titleKey: "home.trust.shipping.title",
                descKey: "home.trust.shipping.desc",
              },
              {
                icon: Shield,
                titleKey: "home.trust.payment.title",
                descKey: "home.trust.payment.desc",
              },
              {
                icon: RotateCcw,
                titleKey: "home.trust.returns.title",
                descKey: "home.trust.returns.desc",
              },
              {
                icon: Headphones,
                titleKey: "home.trust.support.title",
                descKey: "home.trust.support.desc",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border shadow-sm hover:border-primary/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-foreground text-sm font-bold mb-0.5">
                    {t(item.titleKey)}
                  </h4>
                  <p className="text-muted-foreground text-xs">{t(item.descKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bestsellers */}
        <Bestsellers />

        {/* Promo Banner – Full-Width Cinematic Break */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative py-24 lg:py-32 w-full overflow-hidden border-y border-border bg-muted/30"
        >
          {/* Background watermark or glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/10 blur-[180px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
                {t("home.promo.tag")}
              </span>
              <h2 className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-[0.9] font-heading">
                {t("home.promo.title")}
              </h2>
              <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-md leading-relaxed font-medium">
                {t("home.promo.desc")}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 bg-foreground text-background font-black text-xs uppercase tracking-[0.25em] rounded-md hover:bg-primary hover:text-white transition-all shadow-xl shadow-primary/5 hover:shadow-primary/20"
              >
                {t("home.promo.cta")}
              </motion.button>
            </div>

            <div className="relative h-[320px] lg:h-[480px] flex items-center justify-center">
              {/* Background ambient text */}
              <div className="text-[12rem] lg:text-[18rem] font-heading text-foreground/[0.03] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none leading-none tracking-tighter">
                PRO
              </div>
              <motion.img
                src="/images/tire-sport.png"
                alt="Performance Tire"
                className="w-[300px] lg:w-[420px] object-contain relative z-10 drop-shadow-[0_45px_100px_rgba(0,0,0,0.6)]"
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                draggable={false}
              />
            </div>
          </div>
        </motion.section>

        {/* About Quick View */}
        <section className="py-24 lg:py-32 px-6" id="about">
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-5"
            >
              <h2 className="text-4xl md:text-6xl lg:text-7xl text-foreground leading-[0.95]">
                {t("home.about.title")}
              </h2>
              <p className="max-w-2xl mx-auto text-muted-foreground text-lg font-medium leading-relaxed">
                {t("home.about.desc")}
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
