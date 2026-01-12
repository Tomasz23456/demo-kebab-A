"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Minus, Plus, ShoppingBag, Trash2, CheckCircle, ArrowLeft, MapPin, Package, Truck } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useRestaurantStatus } from "@/hooks/use-restaurant-status"
import { RESTAURANT_CONFIG } from "@/config/restaurant"

type OrderType = "na-miejscu" | "na-wynos" | "dostawa"

export default function KoszykPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart()
  const { isOpen, nextOpening } = useRestaurantStatus()
  const [showSuccess, setShowSuccess] = useState(false)
  const [orderType, setOrderType] = useState<OrderType>("na-wynos")

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = orderType === "dostawa" ? RESTAURANT_CONFIG.deliveryFee : 0
  const total = subtotal + delivery

  const handleCheckout = () => {
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
    }, 5000)
  }

  const handleRemove = (id: string) => {
    removeFromCart(id)
  }

  const handleQuantityChange = (id: string, delta: number) => {
    const item = cartItems.find((i) => i.id === id)
    if (item) {
      updateQuantity(id, item.quantity + delta)
    }
  }

  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link
              href="/zamowienie"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-accent mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Powrót do kategorii
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Koszyk</h1>
            <p className="text-lg text-muted-foreground text-pretty">Przejrzyj produkty w koszyku i złóż zamówienie</p>
          </div>

          {showSuccess ? (
            <Card className="border-accent/20 bg-card">
              <CardContent className="p-12 text-center">
                <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-4 text-balance">Dziękujemy!</h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto text-pretty">
                  W pełnej wersji tutaj nastąpi przejście do płatności Stripe/Przelewy24
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setShowSuccess(false)}
                >
                  <Link href="/">Wróć do strony głównej</Link>
                </Button>
              </CardContent>
            </Card>
          ) : cartItems.length > 0 ? (
            <>
              {!isOpen && (
                <Card className="mb-6 border-red-500/20 bg-red-500/10">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                          <span className="text-red-500 font-bold text-lg">!</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2 text-red-500">Lokal zamknięty</h3>
                        <p className="text-muted-foreground mb-2">
                          W tym momencie lokal jest zamknięty - brak możliwości złożenia zamówienia.
                        </p>
                        {nextOpening && (
                          <p className="text-sm text-muted-foreground">Najbliższe otwarcie: {nextOpening}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                  {/* Order Type Selection */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-4">Typ zamówienia</h3>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <button
                          onClick={() => setOrderType("na-miejscu")}
                          className={`p-4 rounded-md border-2 transition-all text-left ${
                            orderType === "na-miejscu"
                              ? "border-accent bg-accent/10"
                              : "border-border bg-card hover:border-accent/50"
                          }`}
                        >
                          <MapPin className="h-5 w-5 text-accent mb-2" />
                          <div className="font-medium mb-1">Na miejscu</div>
                          <div className="text-xs text-muted-foreground">Zjedz w lokalu</div>
                        </button>
                        <button
                          onClick={() => setOrderType("na-wynos")}
                          className={`p-4 rounded-md border-2 transition-all text-left ${
                            orderType === "na-wynos"
                              ? "border-accent bg-accent/10"
                              : "border-border bg-card hover:border-accent/50"
                          }`}
                        >
                          <Package className="h-5 w-5 text-accent mb-2" />
                          <div className="font-medium mb-1">Na wynos</div>
                          <div className="text-xs text-muted-foreground">Odbiór osobisty</div>
                        </button>
                        <button
                          onClick={() => setOrderType("dostawa")}
                          className={`p-4 rounded-md border-2 transition-all text-left ${
                            orderType === "dostawa"
                              ? "border-accent bg-accent/10"
                              : "border-border bg-card hover:border-accent/50"
                          }`}
                        >
                          <Truck className="h-5 w-5 text-accent mb-2" />
                          <div className="font-medium mb-1">Dostawa</div>
                          <div className="text-xs text-muted-foreground">Dostawa pod adres</div>
                        </button>
                      </div>
                    </CardContent>
                  </Card>

                  {cartItems.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold mb-1 text-balance">{item.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2 text-pretty">{item.description}</p>
                            <p className="text-lg font-bold text-accent">{item.price} zł</p>
                          </div>
                          <div className="flex flex-col items-end justify-between">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleRemove(item.id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => handleQuantityChange(item.id, -1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center font-medium">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => handleQuantityChange(item.id, 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="lg:col-span-1">
                <Card className="sticky top-20">
                  <CardHeader>
                    <CardTitle>Podsumowanie</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Produkty</span>
                        <span className="font-medium">{subtotal} zł</span>
                      </div>
                      {orderType === "dostawa" && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Dostawa</span>
                          <span className="font-medium">{delivery} zł</span>
                        </div>
                      )}
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Razem</span>
                      <span className="text-accent">{total} zł</span>
                    </div>
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                      size="lg"
                      onClick={handleCheckout}
                      disabled={!isOpen}
                    >
                      <ShoppingBag className="mr-2 h-5 w-5" />
                      Podsumowanie
                    </Button>
                    {!isOpen && (
                      <p className="text-xs text-center text-red-500 text-pretty">
                        Zamówienie możliwe tylko gdy lokal jest otwarty
                      </p>
                    )}
                    {isOpen && (
                      <p className="text-xs text-center text-muted-foreground text-pretty">
                        To jest demo. Płatności nie są obsługiwane.
                      </p>
                    )}
                  </CardContent>
                </Card>
                </div>
              </div>
            </>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Koszyk jest pusty</h3>
                <p className="text-muted-foreground mb-6">Dodaj produkty z menu</p>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/zamowienie">Przejdź do kategorii</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  )
}
