import { Globe, MessageSquare, Camera, Play, Send } from "lucide-react";
import { useTranslation } from "../../context/I18nContext";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-muted/40 pt-20 pb-10 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary flex items-center justify-center -skew-x-12 rounded-sm">
                <span className="text-white font-bold text-sm skew-x-12">
                  K
                </span>
              </div>
              <span className="font-heading text-lg tracking-tighter text-foreground">
                KHAYTIRE
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs text-start">
              {t("footer.desc")}
            </p>
            <div className="flex gap-3">
              {[Globe, MessageSquare, Camera, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-start">
            <h4 className="font-heading text-foreground uppercase tracking-widest text-xs mb-5">
              {t("footer.quick_links")}
            </h4>
            <ul className="space-y-3">
              {[
                { key: "footer.links.shop", label: "Belanja Ban" },
                { key: "footer.links.promo", label: "Promo Hari Ini" },
                { key: "footer.links.dealer", label: "Cari Dealer" },
                { key: "footer.links.flash_sale", label: "Flash Sale" },
                { key: "footer.links.guide", label: "Panduan Ukuran" },
              ].map((link) => (
                <li key={link.key}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors text-xs uppercase font-semibold tracking-widest"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="text-start">
            <h4 className="font-heading text-foreground uppercase tracking-widest text-xs mb-5">
              {t("footer.help")}
            </h4>
            <ul className="space-y-3">
              {[
                { key: "footer.support.status", label: "Status Pesanan" },
                { key: "footer.support.shipping", label: "Kebijakan Pengiriman" },
                { key: "footer.support.privacy", label: "Kebijakan Privasi" },
                { key: "footer.support.terms", label: "Syarat & Ketentuan" },
                { key: "footer.support.contact", label: "Hubungi Kami" },
              ].map((link) => (
                <li key={link.key}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors text-xs uppercase font-semibold tracking-widest"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="text-start">
            <h4 className="font-heading text-foreground uppercase tracking-widest text-xs mb-5">
              {t("footer.newsletter")}
            </h4>
            <p className="text-muted-foreground text-xs mb-5 leading-relaxed">
              {t("footer.newsletter_desc")}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-card border border-border rounded-lg flex-1 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button className="bg-primary text-white p-3 rounded-lg hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-primary/10 border border-primary/20">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-[10px] uppercase font-semibold tracking-[0.2em]">
            © {new Date().getFullYear()} KhayTire — All Rights Reserved
          </p>
          <div className="flex items-center gap-4 text-muted-foreground text-[10px] uppercase font-semibold tracking-widest">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>GOPAY</span>
            <span>OVO</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
