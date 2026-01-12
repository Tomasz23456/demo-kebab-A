import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const dodatkiProducts = [
  {
    id: "dodatki-1",
    name: "Frytki",
    description: "Chrupiące frytki ze świeżych ziemniaków",
    price: 8,
    image: "/images/french-fries.jpg",
  },
  {
    id: "dodatki-2",
    name: "Frytki z serem",
    description: "Frytki polane roztopionym serem cheddar",
    price: 12,
    image: "/images/kebab-plate-fries.jpg",
  },
  {
    id: "dodatki-3",
    name: "Sos czosnkowy",
    description: "Domowy sos czosnkowy (100ml)",
    price: 3,
    image: "/images/sauce-dip.jpg",
  },
  {
    id: "dodatki-4",
    name: "Sos ostry",
    description: "Pikantny sos chili (100ml)",
    price: 3,
    image: "/images/sauce-dip.jpg",
  },
  {
    id: "dodatki-5",
    name: "Sos tzatziki",
    description: "Tradycyjny sos grecki (100ml)",
    price: 3,
    image: "/images/sauce-dip.jpg",
  },
  {
    id: "dodatki-6",
    name: "Extra mięso",
    description: "Dodatkowa porcja mięsa",
    price: 6,
    image: "/images/kebab-box.jpg",
  },
]

export default function DodatkiPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Dodatki</h1>
          <p className="text-lg text-muted-foreground text-pretty">Frytki, sosy i napoje do Twojego zamówienia</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dodatkiProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
