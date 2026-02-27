"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Minus, Plus, Check } from "lucide-react"
import { products, type Product } from "@/data/products"
import { useCart } from "@/context/cart-context"
import { Navbar } from "@/components/navbar"
import { CartDrawer } from "@/components/cart-drawer"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"

export function ProductPageClient({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-sans mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="tracking-widest uppercase">Back to Shop</span>
            </Link>
          </motion.div>

          {/* Product layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image gallery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-card">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.images[activeImage]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-block bg-primary px-3 py-1 text-[10px] font-sans font-medium tracking-widest uppercase text-primary-foreground">
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>
              {/* Thumbnails */}
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative aspect-square w-20 overflow-hidden bg-card transition-all duration-300 ${
                      activeImage === i
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "opacity-60 hover:opacity-100"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Product details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center"
            >
              <span className="text-xs tracking-[0.3em] uppercase text-primary font-sans">
                {product.category}
              </span>
              <h1 className="mt-3 font-serif text-4xl lg:text-5xl tracking-tight text-foreground">
                {product.name}
              </h1>
              <p className="mt-4 font-serif text-3xl text-primary">
                RM {product.price}
              </p>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed font-sans">
                {product.description}
              </p>

              {/* Color selector */}
              <div className="mt-8">
                <p className="text-xs tracking-[0.3em] uppercase text-foreground font-sans mb-3">
                  Color: <span className="text-muted-foreground">{selectedColor}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm font-sans border transition-all duration-300 ${
                        selectedColor === color
                          ? "border-primary text-primary bg-primary/10"
                          : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                      aria-label={`Select ${color}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size selector */}
              <div className="mt-6">
                <p className="text-xs tracking-[0.3em] uppercase text-foreground font-sans mb-3">
                  Size: <span className="text-muted-foreground">{selectedSize}</span>
                </p>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`flex h-11 w-11 items-center justify-center text-sm font-sans border transition-all duration-300 ${
                        selectedSize === size
                          ? "border-primary text-primary bg-primary/10"
                          : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                      aria-label={`Select size ${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Add to cart */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-12 w-12 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="flex h-12 w-12 items-center justify-center text-sm font-sans text-foreground">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-12 w-12 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Add to cart button */}
                <button
                  onClick={handleAddToCart}
                  disabled={added}
                  className="group relative flex-1 inline-flex items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-gold-start to-gold-end px-10 py-3 text-sm font-sans font-medium tracking-widest uppercase text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] disabled:opacity-80"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {added ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added to Cart
                      </>
                    ) : (
                      "Add to Cart"
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-end to-gold-start opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </button>
              </div>

              {/* Stock indicator */}
              <p className="mt-4 text-xs text-muted-foreground font-sans">
                {product.stock <= 5 ? (
                  <span className="text-primary">
                    Only {product.stock} left in stock
                  </span>
                ) : (
                  "In stock - ships within 2-3 business days"
                )}
              </p>
            </motion.div>
          </div>

          {/* Related products */}
          {relatedProducts.length > 0 && (
            <section className="mt-24 lg:mt-32">
              <h2 className="font-serif text-3xl text-foreground mb-10">
                You May Also Love
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {relatedProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
