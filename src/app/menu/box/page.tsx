import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const boxProducts = [
  {
    id: "box-1",
    name: "Box Kebab",
    description: "Mięso kebab z frytkami, surówką i sosem w pudełku",
    price: 25,
    image: "/images/kebab-box.jpg",
  },
  {
    id: "box-2",
    name: "Box Kurczak",
    description: "Grillowany kurczak z ryżem, warzywami i sosem",
    price: 23,
    image: "/images/chicken-box.jpg",
  },
  {
    id: "box-3",
    name: "Box Mix",
    description: "Kebab i kurczak z frytkami i podwójną surówką",
    price: 28,
    image: "/images/kebab-plate-fries.jpg",
  },
  {
    id: "box-4",
    name: "Box Vege",
    description: "Falafel z hummusem, grillowanymi warzywami i sałatką",
    price: 22,
    image: "/images/vegetarian-kebab.jpg",
  },
]

export default function BoxPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Box</h1>
          <p className="text-lg text-muted-foreground text-pretty">Kompletne zestawy w wygodnym pudełku</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {boxProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
