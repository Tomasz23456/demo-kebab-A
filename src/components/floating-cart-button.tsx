"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"

export function FloatingCartButton() {
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()

  if (totalItems === 0) {
    return null
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <Link href="/koszyk">
        <Button
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg hover:shadow-xl transition-all rounded-full px-6 py-6 h-auto"
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          <span className="font-semibold">Przejdź do koszyka ({totalItems})</span>
        </Button>
      </Link>
    </div>
  )
}
