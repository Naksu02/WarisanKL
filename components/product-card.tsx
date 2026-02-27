"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/data/products"

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/product/${product.slug}`}
        className="group block"
      >
        {/* Image container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-card mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className="inline-block bg-primary px-3 py-1 text-[10px] font-sans font-medium tracking-widest uppercase text-primary-foreground">
                {product.badge}
              </span>
            </div>
          )}

          {/* Quick view overlay */}
          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="mb-8 text-xs tracking-[0.3em] uppercase text-foreground font-sans">
              View Details
            </span>
          </div>
        </div>

        {/* Product info */}
        <div className="space-y-1.5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans">
            {product.category}
          </p>
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-sm font-sans text-primary">
            RM {product.price}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
