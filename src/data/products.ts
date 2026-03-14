export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  currency: string;
  image: string;
  images: string[];
  sizes: number[];
  description: string;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Running Sneakers",
    sku: "SNK-RUN-001",
    category: "Running",
    price: 189,
    currency: "RM",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    description: "Lightweight running sneakers with responsive cushioning. Perfect for daily runs and training sessions.",
    isNew: true,
  },
  {
    id: "2",
    name: "Classic Runners",
    sku: "SNK-RUN-003",
    category: "Running",
    price: 225,
    currency: "RM",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800",
    ],
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Classic design meets modern performance. Breathable upper with durable rubber outsole.",
  },
  {
    id: "3",
    name: "Sport Training",
    sku: "SNK-TRN-004",
    category: "Training",
    price: 299,
    currency: "RM",
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800",
    images: [
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800",
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45, 46],
    description: "Built for high-intensity training. Multi-directional traction and locked-in support.",
    isNew: true,
  },
  {
    id: "4",
    name: "Urban Sneakers",
    sku: "SNK-CSL-005",
    category: "Casual",
    price: 175,
    currency: "RM",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800",
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800",
    ],
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Streetwear staple with premium materials. All-day comfort for city life.",
  },
  {
    id: "5",
    name: "Performance Pro Max",
    sku: "SNK-RUN-006",
    category: "Running",
    price: 420,
    currency: "RM",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800",
    ],
    sizes: [40, 41, 42, 43, 44, 45],
    description: "Elite performance shoe. Carbon plate technology for maximum energy return.",
    isNew: true,
  },
  {
    id: "6",
    name: "Retro High Tops",
    sku: "SNK-CSL-007",
    category: "Casual",
    price: 265,
    currency: "RM",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description: "Heritage-inspired high-top with modern cushioning. A timeless silhouette reimagined.",
  },
];
