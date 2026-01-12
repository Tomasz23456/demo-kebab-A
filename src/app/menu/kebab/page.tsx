import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const kebabProducts = [
  {
    id: "kebab-1",
    name: "Kebab w bułce",
    description: "Świeża bułka z mięsem, warzywami i sosem",
    price: 18,
    image: "/images/kebab-in-bun.jpg",
  },
  {
    id: "kebab-2",
    name: "Kebab na talerzu",
    description: "Mięso z frytkami, surówką i sosem",
    price: 24,
    image: "/images/kebab-plate-fries-alt.jpg",
  },
  {
    id: "kebab-3",
    name: "Duży kebab w bułce",
    description: "Większa porcja mięsa i dodatków",
    price: 22,
    image: "/images/large-kebab-in-bun.jpg",
  },
  {
    id: "kebab-4",
    name: "Kebab wegetariański",
    description: "Z falafelem, świeżymi warzywami i sosem",
    price: 19,
    image: "/images/vegetarian-kebab.jpg",
  },
]

export default function KebabPage() {
  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <Link
          href="/menu"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-accent mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Powrót do menu
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Kebab</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Tradycyjne kebaby przygotowane ze świeżych składników
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {kebabProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
