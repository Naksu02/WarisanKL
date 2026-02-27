"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Luxury Malaysian fashion - Baju Melayu with gold embroidery"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/40" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4"
        >
          <span className="text-xs tracking-[0.5em] uppercase text-primary font-sans">
            Raya Collection 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl leading-tight sm:text-7xl lg:text-8xl tracking-tight text-foreground text-balance"
        >
          <span className="block">Where Heritage</span>
          <span className="block mt-2">
            Meets{" "}
            <span className="italic text-primary">Elegance</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-lg text-base lg:text-lg text-muted-foreground leading-relaxed font-sans"
        >
          Handcrafted luxury Baju Melayu & Baju Kurung, celebrating the artistry
          of Malaysian tradition for the modern soul.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#collections"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-none bg-gradient-to-r from-gold-start to-gold-end px-10 py-4 text-sm font-sans font-medium tracking-widest uppercase text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
          >
            <span className="relative z-10">Explore Collection</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-end to-gold-start opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </a>
          <a
            href="#best-sellers"
            className="inline-flex items-center gap-2 px-10 py-4 text-sm font-sans tracking-widest uppercase text-foreground border border-border hover:border-primary hover:text-primary transition-all duration-500"
          >
            Shop Best Sellers
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
