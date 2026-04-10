import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, Search } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/home/ProductCard";
import { products } from "../data/products";
import { useTranslation } from "../context/I18nContext";

// Extract all unique tags from products
const allTags = Array.from(new Set(products.flatMap((p) => p.tags)));
const allBrands = Array.from(new Set(products.map((p) => p.brand)));

const Products = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "";
  const searchParam = searchParams.get("search") || "";

  const [selectedTag, setSelectedTag] = useState(categoryParam);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  // Sync URL param → state on mount
  useState(() => {
    if (categoryParam) setSelectedTag(categoryParam);
  });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by tag/category
    if (selectedTag) {
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())
      );
    }

    // Filter by brand
    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Filter by search query
    if (searchParam) {
      const q = searchParam.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => parseInt(a.price.replace(/\./g, "")) - parseInt(b.price.replace(/\./g, "")));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => parseInt(b.price.replace(/\./g, "")) - parseInt(a.price.replace(/\./g, "")));
    }

    return result;
  }, [selectedTag, selectedBrand, searchParam, sortBy]);

  const handleTagChange = (tag: string) => {
    const newTag = selectedTag === tag ? "" : tag;
    setSelectedTag(newTag);
    if (newTag) {
      setSearchParams({ category: newTag });
    } else {
      setSearchParams({});
    }
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(selectedBrand === brand ? "" : brand);
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />

      <main className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block">
                {t("products.catalog")}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-foreground uppercase tracking-tight mb-4">
                {searchParam ? (
                  <>{t("products.results_for")} "<span className="text-primary">{searchParam}</span>"</>
                ) : selectedTag ? (
                  <>{t("products.category")}: <span className="text-primary">{selectedTag}</span></>
                ) : (
                  <>{t("products.all_products")}</>
                )}
              </h1>
              <p className="text-muted-foreground text-sm max-w-lg">
                Temukan ban motor terbaik untuk setiap kebutuhan berkendara Anda. Dari harian hingga kompetisi.
              </p>
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 shrink-0 space-y-8">
              <div className="flex items-center gap-3 text-foreground text-xs font-bold uppercase tracking-widest mb-4">
                <SlidersHorizontal className="w-4 h-4 text-primary" />
                {t("products.filter")}
              </div>

              {/* Category / Tags */}
              <div>
                <h3 className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                  Kategori
                </h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagChange(tag)}
                      className={`px-4 py-2 rounded-lg border text-[10px] font-bold uppercase tracking-widest transition-all text-left ${
                        selectedTag === tag
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div>
                <h3 className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                  Brand
                </h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {allBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleBrandChange(brand)}
                      className={`px-4 py-2 rounded-lg border text-[10px] font-bold uppercase tracking-widest transition-all text-left ${
                        selectedBrand === brand
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
                <span className="text-muted-foreground text-xs font-medium">
                  {filteredProducts.length} produk ditemukan
                </span>
                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-muted border border-border text-muted-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg outline-none focus:border-primary/40 cursor-pointer"
                  >
                    <option value="default">{t("products.sort")}</option>
                    <option value="price-asc">Harga: Rendah → Tinggi</option>
                    <option value="price-desc">Harga: Tinggi → Rendah</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              {filteredProducts.length === 0 ? (
                <div className="py-24 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 border border-border">
                    <Search className="w-6 h-6 text-muted-foreground opacity-50" />
                  </div>
                  <h3 className="text-xl font-heading text-foreground uppercase mb-2">
                    {t("products.not_found")}
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-sm">
                    {t("products.not_found_desc")}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <ProductCard {...p} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
