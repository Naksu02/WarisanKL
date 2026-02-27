export interface Product {
  id: string
  slug: string
  name: string
  price: number
  category: "Baju Melayu" | "Baju Kurung"
  image: string
  images: string[]
  colors: string[]
  sizes: string[]
  description: string
  badge?: string
  stock: number
}

export const products: Product[] = [
  {
    id: "1",
    slug: "tengku-midnight-navy",
    name: "Tengku Midnight Navy",
    price: 389,
    category: "Baju Melayu",
    image: "/images/product-1.jpg",
    images: ["/images/product-1.jpg", "/images/collection-melayu.jpg"],
    colors: ["Navy", "Black", "Charcoal"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Crafted from premium cotton-silk blend, the Tengku collection embodies timeless Malaysian elegance. Features intricate gold embroidery on the collar and cuffs, with a modern slim-fit silhouette that flatters every frame.",
    badge: "Raya Special",
    stock: 12,
  },
  {
    id: "2",
    slug: "sultan-emerald-songket",
    name: "Sultan Emerald Songket",
    price: 459,
    category: "Baju Melayu",
    image: "/images/product-2.jpg",
    images: ["/images/product-2.jpg", "/images/collection-melayu.jpg"],
    colors: ["Emerald", "Teal", "Forest"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "The Sultan series draws from the rich heritage of Malay royalty. Hand-woven songket accents adorn the collar and pocket, paired with a luxuriously soft premium fabric that drapes beautifully.",
    badge: "Limited Edition",
    stock: 5,
  },
  {
    id: "3",
    slug: "putera-ivory-classic",
    name: "Putera Ivory Classic",
    price: 349,
    category: "Baju Melayu",
    image: "/images/product-3.jpg",
    images: ["/images/product-3.jpg", "/images/collection-melayu.jpg"],
    colors: ["Ivory", "Cream", "Pearl"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "A celebration of purity and grace. The Putera Ivory features delicate silver threadwork on breathable premium cotton, perfect for the warmth of festive gatherings while maintaining an effortlessly refined appearance.",
    stock: 18,
  },
  {
    id: "4",
    slug: "permaisuri-champagne-lace",
    name: "Permaisuri Champagne Lace",
    price: 429,
    category: "Baju Kurung",
    image: "/images/product-4.jpg",
    images: ["/images/product-4.jpg", "/images/collection-kurung.jpg"],
    colors: ["Champagne", "Gold", "Beige"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "The Permaisuri collection is a tribute to the queens of Malaysia. Exquisite French lace overlays on premium satin, with hand-sewn pearl accents that catch the light with every graceful movement.",
    badge: "Raya Special",
    stock: 8,
  },
  {
    id: "5",
    slug: "puteri-dusty-rose",
    name: "Puteri Dusty Rose",
    price: 399,
    category: "Baju Kurung",
    image: "/images/product-5.jpg",
    images: ["/images/product-5.jpg", "/images/collection-kurung.jpg"],
    colors: ["Dusty Rose", "Blush", "Mauve"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Soft as a whisper, the Puteri Dusty Rose features delicate floral embroidery on flowing chiffon layers. The modern A-line cut ensures comfort without sacrificing the dramatic elegance expected of a Raya ensemble.",
    stock: 14,
  },
  {
    id: "6",
    slug: "maharani-burgundy-gold",
    name: "Maharani Burgundy Gold",
    price: 489,
    category: "Baju Kurung",
    image: "/images/product-6.jpg",
    images: ["/images/product-6.jpg", "/images/collection-kurung.jpg"],
    colors: ["Burgundy", "Maroon", "Wine"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "The crown jewel of our collection. Rich burgundy satin adorned with 24k gold-plated thread embroidery, inspired by the royal courts of the Malay sultanates. A statement piece for the most discerning fashionista.",
    badge: "Limited Edition",
    stock: 3,
  },
]
