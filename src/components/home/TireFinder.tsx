import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../../context/I18nContext";

const options: Record<string, { labelKey: string, opts: string[] }> = {
  brand: { labelKey: "finder.brand", opts: ["Pirelli", "Michelin", "Bridgestone", "Dunlop", "Metzeler"] },
  width: { labelKey: "finder.width", opts: ["90", "100", "110", "120", "150", "160", "180", "190"] },
  aspect: { labelKey: "finder.aspect", opts: ["55", "60", "70", "80", "90"] },
  rim: { labelKey: "finder.rim", opts: ["14", "17", "18", "19", "21"] },
};

const TireFinder = () => {
  const { t } = useTranslation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selections, setSelections] = useState<Record<string, string>>({});

  const toggle = (key: string) =>
    setOpenDropdown((prev) => (prev === key ? null : key));

  const select = (key: string, value: string) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
    setOpenDropdown(null);
  };

  return (
    <div className="relative z-20 -mt-10 max-w-5xl mx-auto px-6 w-full">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="glass p-2.5 rounded-2xl flex flex-col lg:flex-row items-stretch gap-2 shadow-xl shadow-zinc-200/10 dark:shadow-none border border-border/50"
      >
        {Object.entries(options).map(([key, data]) => (
          <div key={key} className="relative flex-1 min-w-0">
            <button
              onClick={() => toggle(key)}
              className="w-full bg-muted hover:bg-muted/80 p-4 rounded-xl flex items-center justify-between gap-2 transition-all group border border-transparent hover:border-border"
            >
              <div className="text-left truncate">
                <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest block mb-0.5">
                  {t(data.labelKey)}
                </span>
                <span className="text-foreground text-sm font-semibold truncate block">
                  {selections[key] || t("finder.any")}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                  openDropdown === key ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {openDropdown === key && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-2xl dark:shadow-none z-50 overflow-hidden"
              >
                {data.opts.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => select(key, opt)}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-muted transition-colors ${
                      selections[key] === opt
                        ? "text-primary font-bold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        ))}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="h-auto lg:h-auto min-h-[56px] px-10 bg-primary text-white font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow shrink-0"
        >
          <Search className="w-4 h-4" />
          {t("finder.cta")}
        </motion.button>
      </motion.div>
    </div>
  );
};

export default TireFinder;
