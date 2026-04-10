export interface Variant {
  id: string;
  name: string;
  price: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  tags: string[];
  image: string;
  description: string;
  descriptionEn: string;
  variants: Variant[];
  gallery: string[];
  stock: number;
  specs: {
    type: string;
    width: string;
    rimSize: string;
    compound: string;
    madeIn: string;
    speedRating: string;
  };
}

export const products: Product[] = [
  {
    id: "pirelli-diablo-rosso-iv",
    name: "DIABLO ROSSO IV",
    brand: "PIRELLI",
    price: "3.450.000",
    originalPrice: "3.850.000",
    rating: 5,
    reviews: 128,
    tags: ["Sport", "Racing"],
    image: "/images/hero-tire.png",
    description: "Generasi terbaru dari keluarga Diablo Rosso yang dirancang khusus untuk penggunaan supersport. Memberikan performa maksimum di lintasan kering dan handling yang super lincah berkat profil multi-radius yang dikembangkan dari WSBK.",
    descriptionEn: "The latest generation of the Diablo Rosso family designed specifically for supersport use. It delivers maximum performance on dry tracks and super agile handling thanks to a multi-radius profile developed from WSBK.",
    variants: [
      { id: "front", name: "Ban Depan (120/70)", price: "1.450.000", image: "/images/hero-tire.png" },
      { id: "rear", name: "Ban Belakang (180/55)", price: "2.150.000", image: "/images/hero-tire.png" },
      { id: "pair", name: "Paket Sepasang (Set)", price: "3.450.000", image: "/images/hero-tire.png" },
    ],
    gallery: ["/images/hero-tire.png", "/images/tire-racing.png", "/images/tire-sport.png"],
    stock: 24,
    specs: {
      type: "Tubeless",
      width: "180/55 ZR17",
      rimSize: "17 Inch",
      compound: "Full Silica (Dual Compound)",
      madeIn: "Germany",
      speedRating: "W (Up to 270 km/h)"
    }
  },
  {
    id: "michelin-power-6",
    name: "POWER 6 COMPETITION",
    brand: "MICHELIN",
    price: "2.780.000",
    rating: 4,
    reviews: 85,
    tags: ["All-Weather", "Street"],
    image: "/images/tire-sport.png",
    description: "Ban jalan raya dengan DNA sirkuit. Michelin Power 6 menawarkan handling yang luar biasa dan traksi maksimal di segala kondisi cuaca. Menggunakan teknologi 2CT+ di ban belakang untuk stabilitas saat cornering.",
    descriptionEn: "A street tire with racing DNA. The Michelin Power 6 offers incredible handling and maximum traction in all weather conditions. It utilizes 2CT+ technology on the rear tire for stability during cornering.",
    variants: [
      { id: "front", name: "Ban Depan Saja", price: "1.250.000", image: "/images/tire-sport.png" },
      { id: "rear", name: "Ban Belakang Saja", price: "1.680.000", image: "/images/tire-sport.png" },
      { id: "pair", name: "Paket Michelin Power", price: "2.780.000", image: "/images/tire-sport.png" },
    ],
    gallery: ["/images/tire-sport.png", "/images/tire-racing.png", "/images/hero-tire.png"],
    stock: 12,
    specs: {
      type: "Tubeless",
      width: "120/70 ZR17",
      rimSize: "17 Inch",
      compound: "Technology 2CT+",
      madeIn: "Spain",
      speedRating: "W (Up to 270 km/h)"
    }
  },
  {
    id: "michelin-anakee-wild",
    name: "ANAKEE WILD",
    brand: "MICHELIN",
    price: "3.250.000",
    rating: 5,
    reviews: 42,
    tags: ["Off-Road", "Adventure"],
    image: "/images/tire-offroad.png",
    description: "Sempurna untuk petualangan off-road tanpa mengorbankan stabilitas di jalan aspal. Desain tapak blok yang inovatif memberikan traksi luar biasa di tanah, lumpur, dan pasir.",
    descriptionEn: "Perfect for off-road adventures without compromising stability on asphalt. The innovative block tread design provides extraordinary traction on dirt, mud, and sand.",
    variants: [
      { id: "set", name: "Anakee Wild Set", price: "3.250.000", image: "/images/tire-offroad.png" },
      { id: "single", name: "Ban Belakang (150/70)", price: "1.850.000", image: "/images/tire-offroad.png" },
    ],
    gallery: ["/images/tire-offroad.png", "/images/tire-racing.png"],
    stock: 8,
    specs: {
      type: "Tubeless",
      width: "150/70 R17",
      rimSize: "17 Inch",
      compound: "Adventure Hard Mix",
      madeIn: "Thailand",
      speedRating: "R (Up to 170 km/h)"
    }
  },
  {
    id: "michelin-power-slick-evo",
    name: "POWER SLICK EVO",
    brand: "MICHELIN",
    price: "4.120.000",
    originalPrice: "4.500.000",
    rating: 5,
    reviews: 18,
    tags: ["Slick", "Track Only", "Racing"],
    image: "/images/tire-racing.png",
    description: "Ban khusus lintasan balap yang tidak legal untuk jalan raya. Memberikan grip mekanis yang konstan dari awal hingga akhir balapan. Sangat mudah digunakan tanpa memerlukan pengaturan suspensi yang kompleks.",
    descriptionEn: "A dedicated race track tire that is not street legal. It provides constant mechanical grip from the beginning to the end of the race. Extremely easy to use without requiring complex suspension setups.",
    variants: [
      { id: "pair", name: "Slick Evo Pair", price: "4.120.000", image: "/images/tire-racing.png" },
      { id: "soft", name: "Soft Compound Pack", price: "4.250.000", image: "/images/tire-racing.png" },
    ],
    gallery: ["/images/tire-racing.png", "/images/hero-tire.png", "/images/tire-sport.png"],
    stock: 5,
    specs: {
      type: "Tubeless",
      width: "190/55 ZR17",
      rimSize: "17 Inch",
      compound: "Racing Slick Compound",
      madeIn: "France",
      speedRating: "V (Up to 240 km/h)"
    }
  },
  {
    id: "pirelli-diablo-rosso-sport",
    name: "DIABLO ROSSO SPORT",
    brand: "PIRELLI",
    price: "850.000",
    rating: 4,
    reviews: 245,
    tags: ["Street", "Sport"],
    image: "/images/hero-tire.png",
    description: "Ban harian dengan performa racing. Diablo Rosso Sport memberikan grip luar biasa di lintasan basah maupun kering, sangat cocok untuk motor bebek dan sport 150cc.",
    descriptionEn: "A daily tire with racing performance. Diablo Rosso Sport delivers exceptional grip on both wet and dry tracks, perfect for underbone and 150cc sport motorcycles.",
    variants: [
      { id: "front", name: "Ban Depan (90/80)", price: "420.000", image: "/images/hero-tire.png" },
      { id: "rear", name: "Ban Belakang (110/70)", price: "530.000", image: "/images/hero-tire.png" },
      { id: "pair", name: "Paket Hemat", price: "850.000", image: "/images/hero-tire.png" },
    ],
    gallery: ["/images/hero-tire.png", "/images/tire-sport.png"],
    stock: 50,
    specs: {
      type: "Tubeless",
      width: "110/70 - 17",
      rimSize: "17 Inch",
      compound: "Single Compound Carbon Black",
      madeIn: "Indonesia",
      speedRating: "S (Up to 180 km/h)"
    }
  }
];



