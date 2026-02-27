"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { X, Minus, Plus, ShoppingBag } from "lucide-react"
import { useCart } from "@/context/cart-context"

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalItems,
    subtotal,
  } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-background/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-[80] flex h-full w-full max-w-md flex-col bg-card border-l border-border"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-3">
                <h2 className="font-serif text-xl text-foreground">
                  Your Cart
                </h2>
                <span className="text-xs text-muted-foreground font-sans">
                  ({totalItems} {totalItems === 1 ? "item" : "items"})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag className="h-12 w-12 text-muted-foreground/40" />
                  <div>
                    <p className="font-serif text-lg text-foreground">
                      Your cart is empty
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground font-sans">
                      Explore our collection and find something you love.
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="mt-4 text-sm tracking-widest uppercase text-primary hover:text-foreground transition-colors font-sans"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  <AnimatePresence>
                    {items.map((item) => {
                      const itemKey = `${item.product.id}-${item.size}-${item.color}`
                      return (
                        <motion.li
                          key={itemKey}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 50 }}
                          transition={{ duration: 0.3 }}
                          className="flex gap-4"
                        >
                          {/* Thumbnail */}
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={closeCart}
                            className="relative h-24 w-20 flex-shrink-0 overflow-hidden bg-secondary"
                          >
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                              sizes="80px"
                            />
                          </Link>

                          {/* Details */}
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <Link
                                href={`/product/${item.product.slug}`}
                                onClick={closeCart}
                                className="font-serif text-sm text-foreground hover:text-primary transition-colors"
                              >
                                {item.product.name}
                              </Link>
                              <p className="text-[10px] text-muted-foreground font-sans mt-0.5">
                                {item.color} / {item.size}
                              </p>
                            </div>

                            <div className="flex items-center justify-between">
                              {/* Quantity controls */}
                              <div className="flex items-center border border-border">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.size,
                                      item.color,
                                      item.quantity - 1
                                    )
                                  }
                                  className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="flex h-7 w-7 items-center justify-center text-xs font-sans text-foreground">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.size,
                                      item.color,
                                      item.quantity + 1
                                    )
                                  }
                                  className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              {/* Price */}
                              <p className="text-sm font-sans text-primary">
                                RM {item.product.price * item.quantity}
                              </p>
                            </div>
                          </div>

                          {/* Remove button */}
                          <button
                            onClick={() =>
                              removeItem(item.product.id, item.size, item.color)
                            }
                            className="self-start text-muted-foreground hover:text-destructive transition-colors"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground font-sans">
                    Subtotal
                  </span>
                  <span className="font-serif text-xl text-foreground">
                    RM {subtotal}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground font-sans">
                  Shipping and taxes calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-gold-start to-gold-end px-10 py-4 text-sm font-sans font-medium tracking-widest uppercase text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
                >
                  <span className="relative z-10">Proceed to Checkout</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-end to-gold-start opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
