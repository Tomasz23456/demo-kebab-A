import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const tortillaProducts = [
  {
    id: "tortilla-1",
    name: "Tortilla Classic",
    description: "Wrap z kurczakiem, świeżymi warzywami i sosem czosnkowym",
    price: 16,
    image: "/images/tortilla-wrap.jpg",
  },
  {
    id: "tortilla-2",
    name: "Tortilla Wołowa",
    description: "Z wołowiną, rukolą, pomidorami i sosem chili",
    price: 19,
    image: "/images/beef-tortilla.jpg",
  },
  {
    id: "tortilla-3",
    name: "Tortilla Vege",
    description: "Wegetariańska z grillowanymi warzywami i hummusem",
    price: 15,
    image: "/images/vegetarian-kebab.jpg",
  },
  {
    id: "tortilla-4",
    name: "Tortilla XL",
    description: "Duża porcja z podwójnym mięsem i dodatkami",
    price: 22,
    image: "/images/tortilla-xl.jpg",
  },
]

export default function TortillaPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Tortilla</h1>
          <p className="text-lg text-muted-foreground text-pretty">Wrapy ze świeżymi składnikami w miękkiej tortilli</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tortillaProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
