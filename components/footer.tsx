import Link from "next/link"

const footerLinks = {
  Shop: ["Baju Melayu", "Baju Kurung", "Accessories", "Gift Cards"],
  Company: ["Our Story", "Artisans", "Sustainability", "Careers"],
  Help: ["Size Guide", "Shipping", "Returns", "Contact"],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.3em] text-foreground">
                WARISAN
              </span>
              <span className="block text-[10px] tracking-[0.5em] uppercase text-muted-foreground mt-0.5">
                Kuala Lumpur
              </span>
            </Link>
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed font-sans max-w-xs">
              Handcrafted luxury fashion celebrating the rich heritage of
              Malaysian culture. Every stitch tells a story.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs tracking-[0.3em] uppercase text-foreground font-sans mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-sans"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 lg:flex-row">
          <p className="text-xs text-muted-foreground font-sans">
            {'2026 WARISAN. All rights reserved.'}
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((link) => (
              <Link
                key={link}
                href="#"
                className="text-xs text-muted-foreground hover:text-primary transition-colors duration-300 font-sans"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
