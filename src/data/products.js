// ================================================================
//  WAGHA TOOLS — Product Catalog
//  Add your real products here. Each product needs:
//  id, name, brand, category, price, image, description
// ================================================================

export const products = [
  // ── WADFOW Power Tools ───────────────────────────────────────
  {
    id: "wdf-001",
    name: "13mm Corded Drill",
    brand: "WADFOW",
    category: "power-tools",
    subcategory: "drills",
    price: 4500,
    originalPrice: 5200,
    image: "https://via.placeholder.com/400x400?text=WADFOW+Drill",
    description: "Professional 850W corded drill with 13mm chuck. Variable speed control, reverse function. Ideal for wood, metal and masonry.",
    features: ["850W motor", "0–2800 RPM", "13mm chuck", "Variable speed", "Reverse function"],
    inStock: true,
    isNew: false,
    isFeatured: true,
    rating: 4.5,
    reviews: 12,
  },
  {
    id: "wdf-002",
    name: "Angle Grinder 115mm",
    brand: "WADFOW",
    category: "power-tools",
    subcategory: "grinders",
    price: 3800,
    originalPrice: 4200,
    image: "https://via.placeholder.com/400x400?text=WADFOW+Grinder",
    description: "Powerful 710W angle grinder for cutting, grinding and polishing. Ergonomic handle for comfortable operation.",
    features: ["710W motor", "11,000 RPM", "115mm disc", "Safety guard", "Side handle"],
    inStock: true,
    isNew: false,
    isFeatured: true,
    rating: 4.3,
    reviews: 8,
  },
  {
    id: "wdf-003",
    name: "Jigsaw 650W",
    brand: "WADFOW",
    category: "power-tools",
    subcategory: "saws",
    price: 5200,
    originalPrice: null,
    image: "https://via.placeholder.com/400x400?text=WADFOW+Jigsaw",
    description: "Variable speed jigsaw for precise cutting in wood, metal and plastic. 4-stage pendulum action.",
    features: ["650W motor", "500–3100 SPM", "4-stage pendulum", "Tool-free blade change", "Dust blower"],
    inStock: true,
    isNew: true,
    isFeatured: false,
    rating: 4.6,
    reviews: 5,
  },
  {
    id: "wdf-004",
    name: "Cordless Drill 20V",
    brand: "WADFOW",
    category: "power-tools",
    subcategory: "drills",
    price: 7800,
    originalPrice: 8500,
    image: "https://via.placeholder.com/400x400?text=WADFOW+Cordless",
    description: "20V lithium-ion cordless drill/driver with 2 batteries. 21+1 torque settings for all applications.",
    features: ["20V Li-Ion", "2 batteries included", "21+1 torque", "2-speed gearbox", "LED work light"],
    inStock: true,
    isNew: true,
    isFeatured: true,
    rating: 4.7,
    reviews: 18,
  },
  {
    id: "wdf-005",
    name: "Random Orbital Sander",
    brand: "WADFOW",
    category: "power-tools",
    subcategory: "sanders",
    price: 3200,
    originalPrice: null,
    image: "https://via.placeholder.com/400x400?text=WADFOW+Sander",
    description: "200W random orbital sander with dust collection bag. 125mm sanding pad for smooth finishes.",
    features: ["200W motor", "125mm pad", "12,000 OPM", "Dust bag", "Hook & loop"],
    inStock: true,
    isNew: false,
    isFeatured: false,
    rating: 4.2,
    reviews: 7,
  },
  // ── INCO Hand Tools ──────────────────────────────────────────
  {
    id: "inco-001",
    name: "Combination Wrench Set 8pc",
    brand: "INCO",
    category: "hand-tools",
    subcategory: "wrenches",
    price: 2200,
    originalPrice: 2600,
    image: "https://via.placeholder.com/400x400?text=INCO+Wrenches",
    description: "8-piece chrome vanadium combination wrench set. Sizes: 8, 10, 12, 13, 14, 17, 19, 22mm.",
    features: ["Chrome vanadium steel", "8 piece set", "8–22mm sizes", "Mirror polished", "Pouch included"],
    inStock: true,
    isNew: false,
    isFeatured: true,
    rating: 4.6,
    reviews: 22,
  },
  {
    id: "inco-002",
    name: "Screwdriver Set 12pc",
    brand: "INCO",
    category: "hand-tools",
    subcategory: "screwdrivers",
    price: 1400,
    originalPrice: null,
    image: "https://via.placeholder.com/400x400?text=INCO+Screwdrivers",
    description: "12-piece professional screwdriver set with Phillips and flat-head bits. Ergonomic grip handles.",
    features: ["12 piece set", "CrV steel tips", "Ergonomic handles", "Phillips & flat", "Magnetic tips"],
    inStock: true,
    isNew: false,
    isFeatured: true,
    rating: 4.4,
    reviews: 15,
  },
  {
    id: "inco-003",
    name: "Hammer 500g",
    brand: "INCO",
    category: "hand-tools",
    subcategory: "hammers",
    price: 850,
    originalPrice: null,
    image: "https://via.placeholder.com/400x400?text=INCO+Hammer",
    description: "Professional claw hammer with fiberglass handle. Drop forged steel head for durability.",
    features: ["500g head", "Drop forged steel", "Fiberglass handle", "Anti-vibration", "Claw end"],
    inStock: true,
    isNew: false,
    isFeatured: false,
    rating: 4.5,
    reviews: 11,
  },
  {
    id: "inco-004",
    name: "Tape Measure 5m",
    brand: "INCO",
    category: "hand-tools",
    subcategory: "measuring",
    price: 650,
    originalPrice: 750,
    image: "https://via.placeholder.com/400x400?text=INCO+Tape",
    description: "5-meter retractable tape measure with auto-lock. Metric and imperial markings. Impact-resistant case.",
    features: ["5m / 16ft", "Auto-lock", "Metric + imperial", "Nylon coated blade", "Belt clip"],
    inStock: true,
    isNew: false,
    isFeatured: false,
    rating: 4.3,
    reviews: 9,
  },
  {
    id: "inco-005",
    name: "Pliers Set 3pc",
    brand: "INCO",
    category: "hand-tools",
    subcategory: "pliers",
    price: 1800,
    originalPrice: 2100,
    image: "https://via.placeholder.com/400x400?text=INCO+Pliers",
    description: "3-piece plier set including combination, long-nose and diagonal cutting pliers. CRV steel construction.",
    features: ["3 piece set", "Chrome vanadium", "Combination pliers", "Long-nose pliers", "Diagonal cutters"],
    inStock: true,
    isNew: false,
    isFeatured: false,
    rating: 4.5,
    reviews: 14,
  },
  {
    id: "inco-006",
    name: "Socket Set 40pc",
    brand: "INCO",
    category: "hand-tools",
    subcategory: "sockets",
    price: 3500,
    originalPrice: 4000,
    image: "https://via.placeholder.com/400x400?text=INCO+Sockets",
    description: "40-piece 1/2\" drive socket set in metric sizes. Chrome vanadium steel with case.",
    features: ["40 piece set", "1/2\" drive", "Metric sizes", "CrV steel", "Carry case"],
    inStock: true,
    isNew: true,
    isFeatured: true,
    rating: 4.7,
    reviews: 20,
  },
];

// ── Helpers ───────────────────────────────────────────────────────
export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

export function getProductsByCategory(category) {
  return products.filter(p => p.category === category);
}

export function getProductsByBrand(brand) {
  return products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
}

export function getFeaturedProducts(limit = 8) {
  return products.filter(p => p.isFeatured).slice(0, limit);
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export const categories = [
  { slug: "power-tools",  name: "Power Tools",  icon: "⚡", desc: "Drills, grinders, saws and more" },
  { slug: "hand-tools",   name: "Hand Tools",   icon: "🔧", desc: "Wrenches, screwdrivers, pliers" },
  { slug: "measuring",    name: "Measuring",    icon: "📐", desc: "Levels, tape measures, squares" },
  { slug: "safety",       name: "Safety Gear",  icon: "🦺", desc: "Gloves, goggles, helmets" },
];
