import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const zestawyProducts = [
  {
    id: "zestaw-1",
    name: "Zestaw Solo",
    description: "Kebab w bułce + frytki + napój",
    price: 26,
    image: "/images/kebab-plate-fries.jpg",
  },
  {
    id: "zestaw-2",
    name: "Zestaw Duo",
    description: "2x Kebab w bułce + 2x frytki + 2x napój",
    price: 48,
    image: "/images/kebab-box.jpg",
  },
  {
    id: "zestaw-3",
    name: "Zestaw Family",
    description: "4x Kebab + 4x frytki + 4x napój",
    price: 88,
    image: "/images/family-set.jpg",
  },
  {
    id: "zestaw-4",
    name: "Zestaw Vege",
    description: "Kebab wegetariański + sałatka + napój",
    price: 28,
    image: "/images/vegetarian-kebab.jpg",
  },
]

export default function ZestawyPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Zestawy</h1>
          <p className="text-lg text-muted-foreground text-pretty">Kompletne zestawy obiadowe</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {zestawyProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
