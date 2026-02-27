"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Baju Melayu",
    subtitle: "For Him",
    description: "Timeless silhouettes reimagined with modern luxury. Songket, silk, and precision tailoring.",
    image: "/images/collection-melayu.jpg",
    href: "#best-sellers",
  },
  {
    title: "Baju Kurung",
    subtitle: "For Her",
    description: "Grace redefined. French lace, premium satin, and hand-sewn artistry in every stitch.",
    image: "/images/collection-kurung.jpg",
    href: "#best-sellers",
  },
]

export function CollectionsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="collections" ref={ref} className="relative py-24 lg:py-32">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="text-xs tracking-[0.5em] uppercase text-primary font-sans">
            The Collections
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-6xl tracking-tight text-foreground text-balance">
            Curated for <span className="italic text-primary">Royalty</span>
          </h2>
        </motion.div>

        {/* Collection cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={collection.href}
                className="group relative block aspect-[4/5] overflow-hidden bg-card"
              >
                <Image
                  src={collection.image}
                  alt={`${collection.title} collection`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
                  <span className="text-xs tracking-[0.3em] uppercase text-primary font-sans mb-2">
                    {collection.subtitle}
                  </span>
                  <h3 className="font-serif text-3xl lg:text-4xl text-foreground mb-3">
                    {collection.title}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-6 font-sans">
                    {collection.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm tracking-widest uppercase text-primary font-sans group-hover:gap-4 transition-all duration-500">
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
