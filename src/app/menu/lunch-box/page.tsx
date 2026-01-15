// Plik: src/app/menu/lunch-box/page.tsx - ZMODYFIKOWANA WERSJA

"use client"

import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation" // DODANO
import { menuCategories } from "@/app/menu/menu-data"
import { getProductsByCategory } from "@/lib/menu-helpers"

export default function LunchBoxPage() { // Zmieniono nazwę funkcji
  const router = useRouter() // DODANO
  const categoryId = "lunch-box" 
  const category = menuCategories.find((cat) => cat.id === categoryId)
  const categoryProducts = getProductsByCategory(categoryId)

  if (!category || categoryProducts.length === 0) {
    return (
      <>
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Kategoria nie znaleziona</h1>
            <button // Zmieniono na button
              onClick={() => router.back()} // Zmieniono na router.back()
              className="inline-flex items-center text-sm text-accent hover:underline"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Powrót do poprzedniej strony
            </button>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <button // Zmieniono na button
          onClick={() => router.back()} // Zmieniono na router.back()
          className="inline-flex items-center text-sm text-muted-foreground hover:text-accent mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Powrót do poprzedniej strony
        </button>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">{category.name}</h1>
          <p className="text-lg text-muted-foreground text-pretty">{category.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}