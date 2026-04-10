import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Flame, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import ThreeDTireViewer from "./ThreeDTireViewer";
import { useState, useEffect, useCallback } from "react";
 
// Countdown timer hook
const useCountdown = (targetHours: number) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: targetHours,
    minutes: 59,
    seconds: 59,
  });
 
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
 
  return timeLeft;
};
 
const SLIDES = [
  {
    id: "maxxis",
    brand: "MAXXIS",
    model: "SUPERMAXX ST",
    discount: "30%",
    price: "2.695.000",
    oldPrice: "3.850.000",
    descKey: "hero.desc.maxxis",
    stats: [
      { value: "450+", labelKey: "hero.stats.products" },
      { value: "12rb", labelKey: "hero.stats.riders" },
      { value: "Gratis", labelKey: "hero.stats.shipping" },
    ],
    accent: "text-primary"
  },
  {
    id: "michelin",
    brand: "MICHELIN",
    model: "ROAD 6 GT",
    discount: "20%",
    price: "4.120.000",
    oldPrice: "5.150.000",
    descKey: "hero.desc.michelin",
    stats: [
      { value: "Premium", labelKey: "hero.stats.riders" },
      { value: "98%", label: "Skor Grip" }, // Keeping specific stats as they are
      { value: "Europe", label: "Import" },
    ],
    accent: "text-blue-500"
  },
  {
    id: "pirelli",
    brand: "PIRELLI",
    model: "DIABLO ROSSO IV",
    discount: "25%",
    price: "3.450.000",
    oldPrice: "4.600.000",
    descKey: "hero.desc.pirelli",
    stats: [
      { value: "Racing", label: "DNA" },
      { value: "Multi", label: "Radius" },
      { value: "Extreme", label: "Leaning" },
    ],
    accent: "text-yellow-500"
  }
];
 
import { useTranslation } from "../../context/I18nContext";

const Hero = () => {
  const { t } = useTranslation();
  const countdown = useCountdown(23);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
 
  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);
 
  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);
 
  // Auto-play
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);
 
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
       x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };
 
  const current = SLIDES[currentIndex];
 
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background layers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] -left-[15%] w-[35%] h-[35%] bg-primary/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[5%] right-[10%] w-[25%] h-[25%] bg-primary/3 blur-[120px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.4] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <span className="absolute top-[25%] right-[-10%] text-[10rem] lg:text-[16rem] font-heading text-foreground/[0.03] leading-none select-none whitespace-nowrap">
          {current.brand}
        </span>
      </div>
 
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 items-center relative z-10 w-full pt-24 pb-16 lg:pt-28">
        {/* Left – Animated Content */}
        <div className="relative order-2 lg:order-1 h-full min-h-[480px] flex flex-col justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 }
              }}
              className="w-full"
            >
              {/* Flash Sale Badge */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-2 px-2.5 py-1 bg-primary/10 border border-primary/20 rounded-md">
                  <Flame className="w-3 h-3 text-primary" />
                  <span className="text-[9px] text-primary font-black uppercase tracking-[0.2em]">
                    {t("hero.flash_sale")}
                  </span>
                </div>
                <div className="flex items-center gap-2 py-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground font-medium tracking-widest tabular-nums font-mono opacity-80">
                    {String(countdown.hours).padStart(2, "0")}:
                    {String(countdown.minutes).padStart(2, "0")}:
                    {String(countdown.seconds).padStart(2, "0")}
                  </span>
                </div>
              </div>
 
              {/* Headline */}
              <div className="mb-6 space-y-1">
                <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl leading-none font-heading uppercase tracking-tight text-foreground">
                  {current.brand} <span className="text-muted-foreground block sm:inline">{current.model}</span>
                </h1>
                <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-primary/40 hidden sm:block" />
                  <span className={`text-xl sm:text-2xl font-heading italic tracking-tight ${current.accent}`}>
                    {t("hero.discount")} {current.discount}
                  </span>
                  <span className="px-2 py-0.5 border border-border text-muted-foreground text-[9px] font-bold uppercase tracking-widest rounded transition-colors hover:border-muted-foreground text-center">
                    {t("hero.limited_time")}
                  </span>
                </div>
              </div>
 
              <p className="max-w-sm text-muted-foreground text-sm md:text-base mb-8 leading-relaxed">
                {t(current.descKey)}
              </p>
 
              {/* Price Group */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-[11px] font-bold line-through tracking-wider">
                    RP {current.oldPrice}
                  </span>
                  <span className="text-2xl md:text-3xl font-heading text-foreground tracking-tight">
                    RP {current.price}
                  </span>
                </div>
                <div className="h-8 w-px bg-border mx-1" />
                <span className="px-1.5 py-2.5 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black rounded vertical-text">
                  -{current.discount}
                </span>
              </div>
 
              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 rounded-lg shadow-xl shadow-primary/10 hover:shadow-primary/20 transition-all border border-primary/50"
                >
                  {t("hero.buy_now")} <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
                <div className="flex items-center gap-3 ml-2">
                  <button onClick={prevSlide} className="p-2 border border-border rounded-full hover:bg-muted transition-colors text-muted-foreground">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={nextSlide} className="p-2 border border-border rounded-full hover:bg-muted transition-colors text-muted-foreground">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
 
              {/* Stats row */}
              <div className="mt-12 pt-8 border-t border-border flex gap-10 sm:gap-16">
                {current.stats.map((stat) => (
                  <div key={stat.label} className="group cursor-default">
                    <div className="text-xl sm:text-2xl font-heading text-foreground mb-0.5 group-hover:text-primary transition-colors">
                      {stat.value}
                    </div>
                    <div className="text-[8px] text-muted-foreground uppercase tracking-[0.3em] font-black group-hover:text-foreground transition-colors">
                      {stat.labelKey ? t(stat.labelKey) : stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
 
          {/* Pagination dots */}
          <div className="absolute -bottom-4 left-0 flex gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1 transition-all duration-500 rounded-full ${
                  idx === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted hover:bg-border"
                }`}
              />
            ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative w-full h-[380px] sm:h-[440px] lg:h-[600px] flex items-center justify-center order-1 lg:order-2 group"
        >
          {/* Interaction Guide */}
          <div className="absolute top-[5%] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-2 bg-muted/30 backdrop-blur-md rounded-full border border-border pointer-events-none group-hover:opacity-100 transition-opacity">
            <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/60 dark:text-white/40 whitespace-nowrap">
              {t("hero.interaction_3d")}
            </span>
          </div>

          <ThreeDTireViewer />

          {/* Floating dynamic badges */}
          <motion.div
            key={`badge-top-${currentIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [0, -6, 0] }}
            transition={{ y: { repeat: Infinity, duration: 3 }, opacity: { duration: 0.4 } }}
            className="absolute top-[10%] right-[5%] glass px-3 py-2 rounded-lg border border-border/50 hidden md:block z-20"
          >
            <div className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mb-0.5">
              {t("hero.spec.compound")}
            </div>
            <div className="text-foreground font-heading text-xs">DUAL COMPOUND</div>
          </motion.div>

          <motion.div
            key={`badge-bottom-${currentIndex}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: [0, 6, 0] }}
            transition={{ y: { repeat: Infinity, duration: 4, delay: 1 }, opacity: { duration: 0.4 } }}
            className="absolute bottom-[12%] left-[5%] glass px-3 py-2 rounded-lg border border-border/50 hidden md:block z-20"
          >
            <div className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mb-0.5">
              {t("hero.spec.tread_life")}
            </div>
            <div className="text-foreground font-heading text-xs">15,000+ KM</div>
          </motion.div>
        </motion.div>
      </div>
 
      {/* Scroll indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30">
        <span className="text-[8px] text-muted-foreground uppercase tracking-[0.3em] font-bold">
          Scroll
        </span>
        <div className="w-px h-8 bg-border relative overflow-hidden">
          <motion.div
            animate={{ top: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute left-0 w-full h-full bg-primary"
          />
        </div>
      </div>
    </section>
  );
};
 
export default Hero;
