import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const salatkiProducts = [
  {
    id: "salatka-1",
    name: "Sałatka z kurczakiem",
    description: "Świeża sałata, grillowany kurczak, pomidory, ogórki",
    price: 20,
    image: "/images/chicken-salad.jpg",
  },
  {
    id: "salatka-2",
    name: "Sałatka kebab",
    description: "Mięso kebab, sałata, pomidory, cebula, sos",
    price: 22,
    image: "/images/chicken-box.jpg",
  },
  {
    id: "salatka-3",
    name: "Sałatka grecka",
    description: "Feta, oliwki, pomidory, ogórki, cebula",
    price: 18,
    image: "/images/greek-salad.jpg",
  },
  {
    id: "salatka-4",
    name: "Sałatka wegetariańska",
    description: "Mix sałat, pomidory, ogórki, papryka, sos jogurtowy",
    price: 16,
    image: "/images/chicken-box.jpg",
  },
]

export default function SalatkiPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Sałatki</h1>
          <p className="text-lg text-muted-foreground text-pretty">Świeże sałatki z najlepszych składników</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {salatkiProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
