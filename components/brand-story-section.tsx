"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const stats = [
  { value: "12+", label: "Years of Craftsmanship" },
  { value: "50K+", label: "Happy Customers" },
  { value: "100%", label: "Handcrafted" },
]

export function BrandStorySection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="our-story" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <Image
              src="/images/brand-story.jpg"
              alt="Artisan hand-embroidering gold thread on luxury fabric"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/30" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <span className="text-xs tracking-[0.5em] uppercase text-primary font-sans mb-4">
              Our Heritage
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl tracking-tight text-foreground mb-6 text-balance">
              Woven with <span className="italic text-primary">Tradition</span>,
              Tailored for <span className="italic text-primary">Tomorrow</span>
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed font-sans">
              <p>
                Born in the heart of Kuala Lumpur, WARISAN is a celebration of
                Malaysian heritage through the lens of contemporary luxury. Every
                piece in our collection is a testament to the artisans who have
                dedicated their lives to preserving the art of traditional Malay
                fashion.
              </p>
              <p>
                From the intricate songket weaving of Terengganu to the delicate
                embroidery techniques passed down through generations, we bring
                together the finest craftsmanship with modern silhouettes that honor
                the past while embracing the future.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.5 + index * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-center lg:text-left"
                >
                  <p className="font-serif text-3xl lg:text-4xl text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-sans">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
