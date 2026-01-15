// Plik: src/components/footer.tsx

"use client"

import Link from "next/link"
import { MapPin, Phone, Clock, Mail, UtensilsCrossed } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { menuCategories } from "@/app/menu/menu-data"
import { RESTAURANT_CONFIG } from "@/config/restaurant" // Importuj RESTAURANT_CONFIG

const [restaurantNamePart1, restaurantNamePart2] = RESTAURANT_CONFIG.name.split(" ")

const menuLinks = [
  { href: "/menu", label: "Zobacz pełne menu" },
  // Zmieniono "/zamowienie" na "/menu" dla spójności z typową nawigacją menu
  ...menuCategories.map((cat) => ({ href: `/menu/${cat.id}`, label: cat.name })),
]

const infoLinks = [
  { href: "/o-nas", label: "O nas" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/zamowienie", label: "Zamów online" },
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
]

export function Footer() {
  const { user } = useAuth()

  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <UtensilsCrossed className="h-6 w-6 text-accent group-hover:scale-110 transition-transform" />
              <div className="text-xl font-bold tracking-tight">
                {restaurantNamePart1} <span className="text-accent">{restaurantNamePart2}</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground text-pretty">
              Najlepsza amerykańska pizza w mieście! Świeże składniki, autentyczne receptury i pasja w każdym kawałku.
            </p>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Nasze menu</h3>
            <ul className="space-y-2">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Informacje</h3>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                {user ? (
                  <Link
                    href="/konto"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    Moje konto
                  </Link>
                ) : (
                  <Link
                    href="/konto"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    Zaloguj / Zarejestruj
                  </Link>
                )}
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontakt</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p>ul. Sosnowa 15</p>
                  <p>01-234 Warszawa, Polska</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <a href="tel:+48789123456" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  +48 789 123 456
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <a
                  href="mailto:kontakt@pizzaparadiso.pl"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  kontakt@pizzaparadiso.pl
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p>Pon-Pt: 11:00 - 22:00</p>
                  <p>Sb-Nd: 12:00 - 23:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} {RESTAURANT_CONFIG.name}. Wszelkie prawa zastrzeżone.
            </p>
            <Link
              href="/polityka-prywatnosci"
              className="text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              Polityka prywatności
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}