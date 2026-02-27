"use client"

import { useState, useEffect, type FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ShoppingBag, Check, Lock, CreditCard, Truck } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { Navbar } from "@/components/navbar"
import { CartDrawer } from "@/components/cart-drawer"

type CheckoutStep = "information" | "confirmation"

function CheckoutField({
  label,
  id,
  type = "text",
  placeholder,
  required = true,
  value,
  onChange,
  halfWidth = false,
}: {
  label: string
  id: string
  type?: string
  placeholder: string
  required?: boolean
  value: string
  onChange: (val: string) => void
  halfWidth?: boolean
}) {
  return (
    <div className={halfWidth ? "flex-1" : "w-full"}>
      <label htmlFor={id} className="block text-xs tracking-wide text-muted-foreground font-sans mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-border bg-secondary px-4 py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary transition-colors duration-300"
      />
    </div>
  )
}

export default function CheckoutPage() {
  const { items, subtotal, totalItems, clearCart } = useCart()

  const [step, setStep] = useState<CheckoutStep>("information")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")
  const [mounted, setMounted] = useState(false)

  // Wait for hydration so sessionStorage cart loads before rendering
  useEffect(() => {
    setMounted(true)
  }, [])

  // Form state
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [stateRegion, setStateRegion] = useState("")
  const [postcode, setPostcode] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvc, setCardCvc] = useState("")
  const [cardName, setCardName] = useState("")

  const shipping = subtotal > 500 ? 0 : 15
  const total = subtotal + shipping

  function handleCardNumberChange(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 16)
    const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ")
    setCardNumber(formatted)
  }

  function handleExpiryChange(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 4)
    if (digits.length >= 3) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`)
    } else {
      setCardExpiry(digits)
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate order processing
    setTimeout(() => {
      const id = `WRS-${Date.now().toString(36).toUpperCase()}`
      setOrderNumber(id)
      setStep("confirmation")
      clearCart()
      setIsSubmitting(false)
    }, 2000)
  }

  // Empty cart state (but not after order confirmation, and wait for hydration)
  if (!mounted) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="flex min-h-screen flex-col items-center justify-center px-6">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </main>
      </>
    )
  }

  if (items.length === 0 && step !== "confirmation") {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="flex min-h-screen flex-col items-center justify-center px-6">
          <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mb-6" />
          <h1 className="font-serif text-3xl text-foreground mb-3">
            Your cart is empty
          </h1>
          <p className="text-sm text-muted-foreground font-sans mb-8 text-center max-w-sm">
            Looks like you haven&apos;t added anything yet. Explore our collection to find something special.
          </p>
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 overflow-hidden bg-gradient-to-r from-gold-start to-gold-end px-10 py-4 text-sm font-sans font-medium tracking-widest uppercase text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
          >
            <span className="relative z-10">Explore Collection</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-end to-gold-start opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </Link>
        </main>
      </>
    )
  }

  // Order confirmation
  if (step === "confirmation") {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="flex min-h-screen flex-col items-center justify-center px-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15, stiffness: 200 }}
            className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary mb-8"
          >
            <Check className="h-10 w-10 text-primary" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center max-w-md"
          >
            <h1 className="font-serif text-4xl text-foreground mb-3">
              Thank You
            </h1>
            <p className="text-sm text-muted-foreground font-sans mb-2">
              Your order has been confirmed
            </p>
            <p className="text-xs text-muted-foreground/60 font-sans mb-8">
              Order #{orderNumber}
            </p>

            <div className="border border-border bg-card p-6 mb-8 text-left">
              <div className="flex items-center gap-3 mb-4">
                <Truck className="h-4 w-4 text-primary" />
                <p className="text-xs tracking-[0.2em] uppercase text-foreground font-sans">
                  Delivery Details
                </p>
              </div>
              <p className="text-sm font-sans text-foreground">
                {firstName} {lastName}
              </p>
              <p className="text-sm font-sans text-muted-foreground mt-1">
                {address}
              </p>
              <p className="text-sm font-sans text-muted-foreground">
                {city}, {stateRegion} {postcode}
              </p>
              <p className="text-sm font-sans text-muted-foreground mt-2">
                {email}
              </p>
            </div>

            <p className="text-xs text-muted-foreground font-sans mb-8">
              A confirmation email has been sent to {email}. Your order will be carefully packaged and dispatched within 2-3 business days.
            </p>

            <Link
              href="/"
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-gradient-to-r from-gold-start to-gold-end px-10 py-4 text-sm font-sans font-medium tracking-widest uppercase text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
            >
              <span className="relative z-10">Continue Shopping</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-end to-gold-start opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </Link>
          </motion.div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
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
              <span className="tracking-widest uppercase">Continue Shopping</span>
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl lg:text-5xl text-foreground mb-12"
          >
            Checkout
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Left column: form fields */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-3 space-y-10"
              >
                {/* Shipping information */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <Truck className="h-4 w-4 text-primary" />
                    <h2 className="text-xs tracking-[0.3em] uppercase text-foreground font-sans">
                      Shipping Information
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <CheckoutField
                        label="First Name"
                        id="firstName"
                        placeholder="Ahmad"
                        value={firstName}
                        onChange={setFirstName}
                        halfWidth
                      />
                      <CheckoutField
                        label="Last Name"
                        id="lastName"
                        placeholder="Razali"
                        value={lastName}
                        onChange={setLastName}
                        halfWidth
                      />
                    </div>
                    <CheckoutField
                      label="Email"
                      id="email"
                      type="email"
                      placeholder="ahmad@example.com"
                      value={email}
                      onChange={setEmail}
                    />
                    <CheckoutField
                      label="Phone"
                      id="phone"
                      type="tel"
                      placeholder="+60 12 345 6789"
                      value={phone}
                      onChange={setPhone}
                    />
                    <CheckoutField
                      label="Address"
                      id="address"
                      placeholder="No. 10, Jalan Bukit Bintang"
                      value={address}
                      onChange={setAddress}
                    />
                    <div className="flex gap-4">
                      <CheckoutField
                        label="City"
                        id="city"
                        placeholder="Kuala Lumpur"
                        value={city}
                        onChange={setCity}
                        halfWidth
                      />
                      <CheckoutField
                        label="State"
                        id="state"
                        placeholder="Wilayah Persekutuan"
                        value={stateRegion}
                        onChange={setStateRegion}
                        halfWidth
                      />
                    </div>
                    <CheckoutField
                      label="Postcode"
                      id="postcode"
                      placeholder="50200"
                      value={postcode}
                      onChange={setPostcode}
                    />
                  </div>
                </section>

                {/* Payment information */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="h-4 w-4 text-primary" />
                    <h2 className="text-xs tracking-[0.3em] uppercase text-foreground font-sans">
                      Payment Information
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <CheckoutField
                      label="Name on Card"
                      id="cardName"
                      placeholder="AHMAD RAZALI"
                      value={cardName}
                      onChange={setCardName}
                    />
                    <CheckoutField
                      label="Card Number"
                      id="cardNumber"
                      placeholder="4242 4242 4242 4242"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                    />
                    <div className="flex gap-4">
                      <CheckoutField
                        label="Expiry"
                        id="cardExpiry"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        halfWidth
                      />
                      <CheckoutField
                        label="CVC"
                        id="cardCvc"
                        placeholder="123"
                        value={cardCvc}
                        onChange={(v) => setCardCvc(v.replace(/\D/g, "").slice(0, 4))}
                        halfWidth
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <Lock className="h-3 w-3 text-muted-foreground/60" />
                    <p className="text-[10px] text-muted-foreground/60 font-sans">
                      Your payment information is encrypted and secure
                    </p>
                  </div>
                </section>
              </motion.div>

              {/* Right column: order summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <div className="sticky top-28 border border-border p-8 bg-card">
                  <h2 className="text-xs tracking-[0.3em] uppercase text-foreground font-sans mb-6">
                    Order Summary ({totalItems} {totalItems === 1 ? "item" : "items"})
                  </h2>

                  <ul className="space-y-4 border-b border-border pb-6 mb-6">
                    {items.map((item) => (
                      <li
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        className="flex gap-4"
                      >
                        <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden bg-secondary">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <p className="font-serif text-xs text-foreground">
                              {item.product.name}
                            </p>
                            <p className="text-[10px] text-muted-foreground font-sans mt-0.5">
                              {item.color} / {item.size} / Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="text-xs font-sans text-primary">
                            RM {item.product.price * item.quantity}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-4 border-b border-border pb-6">
                    <div className="flex items-center justify-between text-sm font-sans">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">RM {subtotal}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm font-sans">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground">
                        {shipping === 0 ? "Complimentary" : `RM ${shipping}`}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-[10px] text-muted-foreground font-sans">
                        Free shipping on orders above RM 500
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-6 mb-8">
                    <span className="text-sm font-sans text-foreground">Total</span>
                    <span className="font-serif text-2xl text-primary">
                      RM {total}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-gold-start to-gold-end px-10 py-4 text-sm font-sans font-medium tracking-widest uppercase text-primary-foreground transition-all duration-500 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <AnimatePresence mode="wait">
                      {isSubmitting ? (
                        <motion.span
                          key="processing"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="relative z-10 flex items-center gap-2"
                        >
                          <svg
                            className="h-4 w-4 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="3"
                              className="opacity-25"
                            />
                            <path
                              d="M4 12a8 8 0 018-8"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              className="opacity-75"
                            />
                          </svg>
                          Processing
                        </motion.span>
                      ) : (
                        <motion.span
                          key="place"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="relative z-10"
                        >
                          Place Order
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-r from-gold-end to-gold-start opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </button>

                  <div className="flex items-center justify-center gap-2 mt-4">
                    <Lock className="h-3 w-3 text-muted-foreground/40" />
                    <p className="text-[10px] text-center text-muted-foreground font-sans">
                      Secure checkout with SSL encryption
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </form>
        </div>
      </main>
    </>
  )
}
