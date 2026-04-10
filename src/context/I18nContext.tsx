import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type Language = "id" | "en";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string>) => string;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Navbar
    "nav.home": "Beranda",
    "nav.products": "Produk",
    "nav.orders": "Pesanan Saya",
    "nav.cart": "Keranjang",
    "nav.search_placeholder": "Cari ban motor...",
    "nav.login_register": "Masuk / Daftar",
    "nav.login": "Masuk",
    "nav.register": "Daftar",
    "nav.menu": "Menu",
    "nav.categories": "Kategori",
    "cat.all_products": "Semua Produk",
    "cat.sport": "Sport",
    "cat.racing": "Racing",
    "cat.touring": "Touring",
    "cat.adventure": "Adventure",
    "cat.off_road": "Off-Road",
    "shipping.free_above": "Gratis Pengiriman > Rp 1.000.000",
    "shipping.official_warranty": "Garansi Resmi & Retur Mudah",    
    // Hero
    "hero.flash_sale": "Flash Sale",
    "hero.limited_time": "Periode Terbatas",
    "hero.buy_now": "Beli Sekarang",
    "hero.interaction_3d": "INTERAKSI 360° (REAL 3D)",
    "hero.spec.compound": "Kompon",
    "hero.spec.tread_life": "Daya Tahan",
    "hero.spec.rim": "Rim",    "hero.discount": "DISKON",
    "hero.stats.products": "Produk",
    "hero.stats.riders": "Rider Puas",
    "hero.stats.shipping": "Gratis Ongkir",
    "hero.desc.maxxis": "Ban sport touring terbaik untuk perjalanan jarak jauh dan cornering agresif. Teknologi compound dual memberikan grip optimal.",
    "hero.desc.michelin": "Standar baru untuk ban sport touring. Memberikan grip basah 15% lebih baik dan usia pakai 10% lebih lama dari Road 5.",
    "hero.desc.pirelli": "Dirancang untuk penggunaan supersport. Memberikan performa maksimum di lintasan kering dan handling super lincah.",

    // Tire Finder
    "finder.title": "Cari Ban",
    "finder.brand": "Brand",
    "finder.width": "Lebar",
    "finder.aspect": "Rasio Aspek",
    "finder.rim": "Ukuran Velg",
    "finder.any": "Semua",
    "finder.cta": "Cari Sekarang",

    // Home
    "home.trust.shipping.title": "Gratis Ongkir",
    "home.trust.shipping.desc": "Pesanan di atas Rp 1.000.000",
    "home.trust.payment.title": "Pembayaran Aman",
    "home.trust.payment.desc": "100% enkripsi checkout",
    "home.trust.returns.title": "Retur Mudah",
    "home.trust.returns.desc": "Kebijakan retur 30 hari",
    "home.trust.support.title": "Dukungan 24/7",
    "home.trust.support.desc": "Layanan bantuan rider",
    "home.promo.tag": "Standar Premium",
    "home.promo.title": "BAN BERKUALITAS HARGA TERJANGKAU",
    "home.promo.desc": "Semua ban di KhayTire diuji dalam kondisi paling ekstrem untuk memastikan keandalan 100% saat berkendara di lintasan balap maupun jalan raya.",
    "home.promo.cta": "Lihat Katalog Utama",
    "home.about.title": "TOKO BAN MOTOR TERPERCAYA",
    "home.about.desc": "Sejak 2026, KhayTire hadir sebagai toko ban motor yang mengutamakan kualitas, harga terbaik, dan layanan pelanggan yang responsif.",

    // Products
    "products.catalog": "Katalog",
    "products.all": "Semua Produk",
    "products.all_products": "Semua Produk",
    "products.category": "Kategori",
    "products.results_for": "Hasil untuk",
    "products.filter": "Filter",
    "products.sort": "Urutkan",
    "products.not_found": "Tidak Ada Hasil",
    "products.not_found_desc": "Coba ubah filter atau kata kunci pencarian Anda.",

    "home.bestseller.tag": "Pilihan Terbaik",
    "home.bestseller.title": "Bestsellers",
    "home.bestseller.subtitle": "Minggu Ini",
    "nav.view_all": "Lihat Semua Produk",

    "cart.title": "Keranjang Belanja",
    "cart.empty": "Keranjang Anda Kosong",
    "cart.empty_desc": "Sepertinya Anda belum menambahkan produk apapun ke keranjang.",
    "cart.start_shopping": "Mulai Belanja Sekarang",
    "cart.checkout": "Checkout",
    "cart.total": "Total Keranjang",
    "cart.price": "Harga",
    "cart.quantity": "Jumlah",
    "cart.item_removed": "Item dihapus dari keranjang",

    // Product Detail
    "product.stock": "Stok",
    "product.available": "Tersedia",
    "product.options": "Pilihan",
    "product.add_to_cart": "Tambah ke Keranjang",
    "product.buy_now": "Beli Sekarang",
    "product.related": "Produk Terkait",
    "product.explore_all": "Lihat Semua",
    "product.description_tab": "Deskripsi",
    "product.specs_tab": "Spesifikasi",
    "product.added_success": "Berhasil Ditambahkan!",
    "product.added_desc": "Item telah masuk ke keranjang belanja Anda.",
    "product.warranty": "Garansi Resmi",
    "product.shipping_trust": "Bebas Ongkir",
    "product.returns_trust": "Retur Mudah",
    "product.desc_text": "Ban {name} adalah pilihan unggul bagi pengendara yang mencari keseimbangan sempurna antara traksi jalan raya dan efisiensi bahan bakar. Dengan teknologi terbaru dari {brand}, ban ini menjamin perjalanan Anda aman di berbagai kondisi cuaca.",
    // Order List
    "orders.title": "Riwayat Pesanan",
    "orders.empty": "Belum ada pesanan.",
    "orders.start_shopping": "Mulai Belanja",
    "orders.order_id": "ID Pesanan",
    "orders.date": "Tanggal",
    "orders.status": "Status",
    "orders.total": "Total",
    "orders.view_detail": "Lihat Detail",
    "orders.status.pending": "Menunggu",
    "orders.status.completed": "Selesai",
    "orders.status.cancelled": "Dibatalkan",

    // Order Detail
    "order_detail.title": "Detail Pesanan",
    "order_detail.summary": "Ringkasan Belanja",
    "order_detail.shipping_info": "Informasi Pengiriman",
    "order_detail.payment_info": "Informasi Pembayaran",
    "order_detail.complete_order": "Konfirmasi Selesai",
    "order_detail.complete_success": "Pesanan telah diselesaikan!",
    "order_detail.back": "Kembali ke Daftar Pesanan",
    "order_detail.resi": "Nomor Resi",
    "order_detail.track": "Lacak Paket",
    
    // Checkout
    "checkout.title": "Checkout",
    "checkout.shipping": "Informasi Pengiriman",
    "checkout.payment": "Metode Pembayaran",
    "checkout.pay_now": "Bayar Sekarang",
    "checkout.success": "Pesanan Berhasil!",
    "checkout.summary": "Ringkasan Pesanan",
    "checkout.item_total": "Total Produk",

    // Footer
    "footer.desc": "Toko ban motor terpercaya untuk para rider yang tidak kompromi soal kualitas dan keselamatan berkendara.",
    "footer.quick_links": "Menu Cepat",
    "footer.help": "Bantuan",
    "footer.newsletter": "Newsletter",
    "footer.newsletter_desc": "Daftar untuk mendapatkan info promo eksklusif dan akses awal ke produk baru.",
    "footer.links.shop": "Belanja Ban",
    "footer.links.promo": "Promo Hari Ini",
    "footer.links.dealer": "Cari Dealer",
    "footer.links.flash_sale": "Flash Sale",
    "footer.links.guide": "Panduan Ukuran",
    "footer.support.status": "Status Pesanan",
    "footer.support.shipping": "Kebijakan Pengiriman",
    "footer.support.privacy": "Kebijakan Privasi",
    "footer.support.terms": "Syarat & Ketentuan",
    "footer.support.contact": "Hubungi Kami",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.orders": "My Orders",
    "nav.cart": "Cart",
    "nav.search_placeholder": "Search tires...",
    "nav.login_register": "Login / Register",
    "nav.login": "Login",
    "nav.register": "Register",
    "nav.menu": "Menu",
    "nav.categories": "Categories",
    "cat.all_products": "All Products",
    "cat.sport": "Sport",
    "cat.racing": "Racing",
    "cat.touring": "Touring",
    "cat.adventure": "Adventure",
    "cat.off_road": "Off-Road",
    "shipping.free_above": "Free Shipping > Rp 1.000.000",
    "shipping.official_warranty": "Official Warranty & Easy Returns",

    // Hero
    "hero.flash_sale": "Flash Sale",
    "hero.limited_time": "Limited Time",
    "hero.buy_now": "Buy Now",
    "hero.interaction_3d": "360° INTERACTION (REAL 3D)",
    "hero.spec.compound": "Compound",
    "hero.spec.tread_life": "Tread Life",
    "hero.spec.rim": "Rim",    "hero.discount": "OFF",
    "hero.stats.products": "Products",
    "hero.stats.riders": "Happy Riders",
    "hero.stats.shipping": "Free Shipping",
    "hero.desc.maxxis": "The best sport touring tire for long distance travel and aggressive cornering. Dual compound technology provides optimal grip.",
    "hero.desc.michelin": "A new standard for sport touring tires. Provides 15% better wet grip and 10% longer life than Road 5.",
    "hero.desc.pirelli": "Designed for supersport use. Provides maximum performance on dry tracks and super agile handling.",

    // Tire Finder
    "finder.title": "Find Tires",
    "finder.brand": "Brand",
    "finder.width": "Width",
    "finder.aspect": "Aspect Ratio",
    "finder.rim": "Rim Size",
    "finder.any": "Any",
    "finder.cta": "Find Now",

    // Home
    "home.trust.shipping.title": "Free Shipping",
    "home.trust.shipping.desc": "Orders above Rp 1.000.000",
    "home.trust.payment.title": "Secure Payment",
    "home.trust.payment.desc": "100% encrypted checkout",
    "home.trust.returns.title": "Easy Returns",
    "home.trust.returns.desc": "30-day return policy",
    "home.trust.support.title": "24/7 Support",
    "home.trust.support.desc": "Rider support service",
    "home.promo.tag": "Premium Standards",
    "home.promo.title": "QUALITY TIRES AT AFFORDABLE PRICES",
    "home.promo.desc": "All tires at KhayTire are tested in the most extreme conditions to ensure 100% reliability for both racing and road use.",
    "home.promo.cta": "View Main Catalog",
    "home.about.title": "TRUSTED MOTORCYCLE TIRE SHOP",
    "home.about.desc": "Since 2026, KhayTire has been providing quality motorcycle tires with the best prices and responsive customer service.",

    // Products
    "products.catalog": "Catalog",
    "products.all": "All Products",
    "products.all_products": "All Products",
    "products.category": "Category",
    "products.results_for": "Results for",
    "products.filter": "Filter",
    "products.sort": "Sort",
    "products.not_found": "No Results Found",
    "products.not_found_desc": "Try changing your filters or search keywords.",

    "home.bestseller.tag": "Premium Selection",
    "home.bestseller.title": "Bestsellers",
    "home.bestseller.subtitle": "of the Season",
    "nav.view_all": "View All Products",

    "cart.title": "Shopping Cart",
    "cart.empty": "Your Cart is Empty",
    "cart.empty_desc": "Looks like you haven't added anything to your cart yet.",
    "cart.start_shopping": "Start Shopping Now",
    "cart.checkout": "Checkout",
    "cart.total": "Cart Total",
    "cart.price": "Price",
    "cart.quantity": "Quantity",
    "cart.item_removed": "Item removed from cart",

    // Product Detail
    "product.stock": "Stock",
    "product.available": "Available",
    "product.options": "Options",
    "product.add_to_cart": "Add to Cart",
    "product.buy_now": "Buy Now",
    "product.related": "Related Products",
    "product.explore_all": "Explore All",
    "product.description_tab": "Description",
    "product.specs_tab": "Specifications",
    "product.added_success": "Successfully Added!",
    "product.added_desc": "Item has been added to your shopping cart.",
    "product.warranty": "Official Warranty",
    "product.shipping_trust": "Free Shipping",
    "product.returns_trust": "Easy Returns",
    "product.desc_text": "The {name} tire is a superior choice for riders seeking the perfect balance between road traction and fuel efficiency. With the latest technology from {brand}, this tire ensures your journey is safe in various weather conditions.",

    // Order List
    "orders.title": "Order History",
    "orders.empty": "No orders found.",
    "orders.start_shopping": "Start Shopping",
    "orders.order_id": "Order ID",
    "orders.date": "Date",
    "orders.status": "Status",
    "orders.total": "Total",
    "orders.view_detail": "View Detail",
    "orders.status.pending": "Pending",
    "orders.status.completed": "Completed",
    "orders.status.cancelled": "Cancelled",

    // Order Detail
    "order_detail.title": "Order Details",
    "order_detail.summary": "Order Summary",
    "order_detail.shipping_info": "Shipping Information",
    "order_detail.payment_info": "Payment Information",
    "order_detail.complete_order": "Confirm Received",
    "order_detail.complete_success": "Order marked as completed!",
    "order_detail.back": "Back to Order List",
    "order_detail.resi": "Tracking Number",
    "order_detail.track": "Track Package",

    // Checkout
    "checkout.title": "Checkout",
    "checkout.shipping": "Shipping Information",
    "checkout.payment": "Payment Method",
    "checkout.pay_now": "Pay Now",
    "checkout.success": "Order Successful!",
    "checkout.summary": "Order Summary",
    "checkout.item_total": "Item Total",

    // Footer
    "footer.desc": "Trusted motorcycle tire shop for riders who do not compromise on quality and safety.",
    "footer.quick_links": "Quick Menu",
    "footer.help": "Help Center",
    "footer.newsletter": "Newsletter",
    "footer.newsletter_desc": "Sign up for exclusive promo info and early access to new products.",
    "footer.links.shop": "Shop Tires",
    "footer.links.promo": "Daily Deals",
    "footer.links.dealer": "Find Dealer",
    "footer.links.flash_sale": "Flash Sale",
    "footer.links.guide": "Size Guide",
    "footer.support.status": "Order Status",
    "footer.support.shipping": "Shipping Policy",
    "footer.support.privacy": "Privacy Policy",
    "footer.support.terms": "Terms & Conditions",
    "footer.support.contact": "Contact Us",
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("khaytire_lang");
    return (saved as Language) || "id";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("khaytire_lang", lang);
  };

  const t = (key: string, params?: Record<string, string>): string => {
    let translation = translations[language][key] || key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        translation = translation.replace(`{${k}}`, v);
      });
    }
    return translation;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useTranslation must be used within I18nProvider");
  return context;
};
