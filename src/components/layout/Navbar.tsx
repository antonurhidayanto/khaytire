import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";

const categories = [
  { name: "cat.all_products", href: "/products" },
  { name: "cat.sport", href: "/products?category=Sport" },
  { name: "cat.racing", href: "/products?category=Racing" },
  { name: "cat.touring", href: "/products?category=All-Weather" },
  { name: "cat.adventure", href: "/products?category=Adventure" },
  { name: "cat.off_road", href: "/products?category=Off-Road" },
];

import { useTranslation, type Language } from "../../context/I18nContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useTranslation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsMobileMenuOpen(false);
      setShowMobileSearch(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "id" ? "en" : "id");
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-sm"
            : "bg-background/70 backdrop-blur-xl border-b border-border"
        )}
      >
        {/* Top Promo Bar */}
        <div className="bg-primary/5 border-b border-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 sm:py-2 flex items-center justify-between gap-4 text-[8px] sm:text-[10px] text-muted-foreground uppercase tracking-[0.15em] sm:tracking-[0.2em] font-bold">
            <div className="flex items-center gap-4">
              <span className="truncate">🚀 {t("shipping.free_above")}</span>
              <span className="hidden sm:inline text-border">•</span>
              <span className="hidden sm:inline">⚡ {t("shipping.official_warranty")}</span>
            </div>
            
            <div className="flex items-center gap-4">
               {/* Theme Toggle */}
               <button 
                 onClick={toggleTheme}
                 className="p-1 px-2 rounded-full hover:bg-muted transition-colors flex items-center gap-2 group"
               >
                 {theme === 'light' ? (
                   <Moon className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                 ) : (
                   <Sun className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                 )}
                 <span className="hidden lg:inline text-[9px] font-bold">MODE</span>
               </button>

               {/* Language Switcher Small */}
               <button 
                 onClick={toggleLanguage}
                 className="flex items-center gap-2 hover:text-foreground transition-colors border-l border-border pl-4 py-0.5"
               >
                 <span className={cn(language === 'id' ? "text-primary" : "text-muted-foreground")}>ID</span>
                 <span className="text-border">|</span>
                 <span className={cn(language === 'en' ? "text-primary" : "text-muted-foreground")}>EN</span>
               </button>
            </div>
          </div>
        </div>

        {/* Main Bar */}
        <div className="px-4 sm:px-6 lg:px-12 py-2.5 sm:py-3">
          <div className="max-w-7xl mx-auto flex items-center gap-3 sm:gap-6 lg:gap-10">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-primary flex items-center justify-center -skew-x-12 group-hover:rotate-6 transition-transform duration-300 rounded-sm">
                <span className="text-white font-bold text-base sm:text-lg skew-x-12">K</span>
              </div>
              <span className="font-heading text-lg sm:text-xl tracking-tighter text-foreground hidden sm:inline">
                KHAYTIRE
              </span>
            </Link>

            {/* Search Bar - Desktop & Tablet */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
              <div className="w-full flex items-center bg-muted border border-border rounded-xl overflow-hidden focus-within:border-primary/40 focus-within:bg-background focus-within:shadow-sm transition-all duration-300">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("nav.search_placeholder")}
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none"
                />
                <button
                  type="submit"
                  className="px-4 h-full text-muted-foreground hover:text-primary transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-auto">
              {/* My Orders Link */}
              <Link
                to="/orders"
                className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-muted"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                <span className="text-[10px] font-bold uppercase tracking-widest">{t("nav.orders")}</span>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-muted relative"
              >
                <ShoppingCart className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-primary text-white text-[8px] min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center font-bold leading-none">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User - hidden for now to simplify */}
              <button className="hidden lg:flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-muted">
                <User className="w-[18px] h-[18px]" />
              </button>

              {/* Mobile toggle */}
              <button
                className="lg:hidden text-foreground p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar - slides down */}
        {showMobileSearch && (
          <div className="md:hidden border-t border-border px-4 py-3 bg-background/95 backdrop-blur-xl">
            <form onSubmit={handleSearch}>
              <div className="w-full flex items-center bg-muted border border-border rounded-xl overflow-hidden">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("nav.search_placeholder")}
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  autoFocus
                />
                <button type="submit" className="px-4 text-muted-foreground hover:text-primary">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Category Bar - Desktop only */}
        <div className="hidden lg:block border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center gap-8 py-2.5">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={cat.href}
                className="text-[10px] font-bold text-muted-foreground hover:text-foreground uppercase tracking-[0.15em] transition-colors whitespace-nowrap"
              >
                {t(cat.name)}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu - FULL SCREEN OVERLAY with z-50 to ensure it's ALWAYS on top */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Menu Panel - slides from right */}
          <div className="relative ml-auto w-full max-w-sm h-full bg-background border-l border-border flex flex-col overflow-y-auto">
            {/* Menu Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <span className="font-heading text-lg text-foreground tracking-tight">{t("nav.menu")}</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-muted text-foreground hover:bg-muted/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile search inside menu */}
            <div className="px-6 py-4 border-b border-border">
              <form onSubmit={handleSearch}>
                <div className="w-full flex items-center bg-muted border border-border rounded-xl overflow-hidden">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("nav.search_placeholder")}
                    className="flex-1 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  <button type="submit" className="px-4 text-muted-foreground">
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>

            {/* Categories */}
            <div className="flex-1 px-6 py-4 space-y-1">
              <p className="text-muted-foreground text-[9px] font-bold uppercase tracking-[0.2em] mb-4 text-start">{t("nav.categories")}</p>
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  to={cat.href}
                  className="block py-3 text-base font-heading text-foreground hover:text-primary transition-colors border-b border-border/50 text-start"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t(cat.name)}
                </Link>
              ))}
              
              {/* Added My Orders to mobile menu */}
              <Link
                to="/orders"
                className="flex items-center gap-3 py-4 text-primary font-bold uppercase tracking-widest text-[11px] border-b border-border/50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <ShoppingBag className="w-4 h-4" />
                {t("nav.orders")}
              </Link>
            </div>

            {/* Bottom Actions */}
            <div className="px-6 py-6 border-t border-border space-y-3">
              <button 
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-border hover:bg-muted transition-colors mb-2"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  {theme === 'light' ? t("nav.dark_mode") || "Dark Mode" : t("nav.light_mode") || "Light Mode"}
                </span>
                {theme === 'light' ? <Moon className="w-4 h-4 text-muted-foreground" /> : <Sun className="w-4 h-4 text-primary" />}
              </button>
              
              <button className="w-full bg-foreground py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs text-background shadow-lg shadow-foreground/20">
                {t("nav.login")}
              </button>
              <button className="w-full border border-border py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs text-foreground hover:bg-muted transition-colors">
                {t("nav.register")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
