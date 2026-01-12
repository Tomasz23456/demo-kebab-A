"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const [isAnimating, setIsAnimating] = useState(false)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
    })

    // Trigger animation
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-md flex flex-col h-full">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <CardContent className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-1 text-balance">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-4 text-pretty leading-relaxed flex-grow">{product.description}</p>
        <div className="flex items-center justify-between mt-auto pt-4">
          <span className="text-2xl font-bold">{product.price} zł</span>
          <Button
            size="sm"
            className={`bg-accent text-accent-foreground hover:bg-accent/90 transition-transform ${
              isAnimating ? "scale-110" : "scale-100"
            }`}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Dodaj do koszyka
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
