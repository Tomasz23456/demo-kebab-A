// Plik: src/components/navigation.tsx

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, ShoppingCart, Pizza, User, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { useState } from "react"
import { AuthSheetContent } from "@/components/auth-sheet-content"
import { RESTAURANT_CONFIG } from "@/config/restaurant" // Importuj RESTAURANT_CONFIG

export function Navigation() {
  const pathname = usePathname()
  const { getTotalItems } = useCart()
  const { user, logout } = useAuth()
  const [showAuthSheet, setShowAuthSheet] = useState(false)
  const totalItems = getTotalItems()

  const [restaurantNamePart1, restaurantNamePart2] = RESTAURANT_CONFIG.name.split(" ")

  const links = [
    { href: "/", label: "Strona główna" },
    { href: "/menu", label: "Menu" },
    { href: "/o-nas", label: "O nas" },
    { href: "/kontakt", label: "Kontakt" },
  ]

  const handleLogout = () => {
    logout()
    setShowAuthSheet(false)
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto h-16 items-center px-2 sm:px-3 md:px-4">
        {/* Mobile Layout */}
        <div className="flex items-center justify-between h-full md:hidden w-full">
          <Link href="/" className="group flex items-center space-x-2 flex-shrink-0 min-w-0">
            <Pizza className="h-6 w-6 text-accent transition-transform group-hover:rotate-12 group-hover:scale-110 flex-shrink-0" />
            <div className="text-xl font-bold tracking-tighter whitespace-nowrap transition-colors group-hover:text-accent/90">
              {restaurantNamePart1} <span className="text-accent">{restaurantNamePart2}</span>
            </div>
          </Link>
          <div className="flex items-center gap-1 flex-shrink-0">
            {user ? (
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <User className="h-4 w-4 text-accent" />
              </div>
            ) : (
              <Sheet open={showAuthSheet} onOpenChange={setShowAuthSheet}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <User className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <AuthSheetContent onClose={() => setShowAuthSheet(false)} />
                </SheetContent>
              </Sheet>
            )}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-6 mt-8">
                  <h2 className="text-xl font-bold mb-2">Menu</h2>
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-lg font-medium transition-colors py-2 px-4 rounded-md hover:bg-accent/10 ${
                        pathname === link.href ? "text-accent font-semibold" : "text-foreground hover:text-accent"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-4 mt-4 border-t border-border space-y-3">
                    <Link href="/zamowienie">
                      <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        Zamów online
                      </Button>
                    </Link>
                    <Link href="/koszyk">
                      <Button size="lg" variant="outline" className="w-full relative">
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Koszyk
                        {totalItems > 0 && (
                          <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold">
                            {totalItems > 9 ? "9+" : totalItems}
                          </span>
                        )}
                      </Button>
                    </Link>
                    {user && (
                      <Button
                        size="lg"
                        variant="outline"
                        className="w-full"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-2 h-5 w-5" />
                        Wyloguj
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Desktop/Tablet Layout */}
        <div className="hidden md:flex h-full items-center w-full">
          {/* Logo - Left Side */}
          <div className="flex justify-start min-w-0 flex-shrink-0">
            <Link href="/" className="group flex items-center space-x-2 md:space-x-3 transition-all duration-200">
              <Pizza className="h-7 w-7 md:h-8 md:w-8 text-accent transition-transform group-hover:rotate-12 group-hover:scale-110 flex-shrink-0" />
              <div className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tighter whitespace-nowrap transition-colors group-hover:text-accent/90">
                {restaurantNamePart1} <span className="text-accent">{restaurantNamePart2}</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Centered Links */}
          <div className="hidden md:flex items-center gap-2 md:gap-3 lg:gap-4 xl:gap-6 justify-center flex-1 min-w-0 mx-2 md:mx-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs md:text-sm font-medium transition-colors hover:text-accent whitespace-nowrap flex-shrink-0 ${
                  pathname === link.href ? "text-accent font-semibold" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-1.5 md:gap-2 lg:gap-3 xl:gap-4 min-w-0 flex-shrink-0 ml-auto">
            {/* Tablet: Only show essential buttons */}
            <div className="md:flex lg:hidden items-center gap-1.5 md:gap-2">
              <Link href="/zamowienie" className="flex-shrink-0">
                <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs md:text-sm px-2 md:px-3">
                  Zamów online
                </Button>
              </Link>
              <Link href="/koszyk" className="relative flex-shrink-0">
                <Button size="sm" variant="outline" className="h-8 w-8 md:h-9 md:w-auto p-0 md:px-3">
                  <ShoppingCart className="h-4 w-4" />
                </Button>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>
              {user ? (
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <User className="h-3.5 w-3.5 md:h-4 md:w-4 text-accent" />
                </div>
              ) : (
                <Sheet open={showAuthSheet} onOpenChange={setShowAuthSheet}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="flex-shrink-0 h-8 w-8 md:h-9 md:w-9">
                      <User className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <AuthSheetContent onClose={() => setShowAuthSheet(false)} />
                  </SheetContent>
                </Sheet>
              )}
            </div>

            {/* Desktop: Full buttons with links */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-4">
              {/* Zamów online Button */}
              <Link href="/zamowienie" className="flex-shrink-0">
                <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
                  Zamów online
                </Button>
              </Link>

              {/* Koszyk Button */}
              <Link href="/koszyk" className="relative flex-shrink-0">
                <Button size="sm" variant="outline" className="whitespace-nowrap">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Koszyk
                </Button>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>

              {/* Auth Section */}
              {user ? (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-2 px-2 xl:px-3 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors min-w-0 max-w-[140px] xl:max-w-none">
                    <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <User className="h-3.5 w-3.5 xl:h-4 xl:w-4 text-accent" />
                    </div>
                    <span className="text-xs xl:text-sm font-medium truncate">{user.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-muted-foreground hover:text-foreground flex-shrink-0"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                    <span className="hidden xl:inline">Wyloguj</span>
                  </Button>
                </div>
              ) : (
                <Sheet open={showAuthSheet} onOpenChange={setShowAuthSheet}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="sm" className="flex-shrink-0 whitespace-nowrap">
                      <User className="h-4 w-4 mr-1.5 xl:mr-2" />
                      <span className="text-xs xl:text-sm">Zaloguj / Zarejestruj</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <AuthSheetContent onClose={() => setShowAuthSheet(false)} />
                  </SheetContent>
                </Sheet>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}