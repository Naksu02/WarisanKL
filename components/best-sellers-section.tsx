"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { products } from "@/data/products"
import { ProductCard } from "@/components/product-card"

export function BestSellersSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="best-sellers" ref={ref} className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 lg:mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
        >
          <div>
            <span className="text-xs tracking-[0.5em] uppercase text-primary font-sans">
              Most Loved
            </span>
            <h2 className="mt-4 font-serif text-4xl lg:text-6xl tracking-tight text-foreground">
              Best Sellers
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground leading-relaxed font-sans lg:text-right">
            Our most sought-after pieces, chosen by those who appreciate
            the finest in Malaysian fashion craftsmanship.
          </p>
        </motion.div>

        {/* Products grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
