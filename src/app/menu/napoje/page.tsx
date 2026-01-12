import { Navigation } from "@/components/navigation"
import { ProductCard } from "@/components/product-card"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const napojeProducts = [
  {
    id: "napoje-1",
    name: "Cola 0.5L",
    description: "Orzeźwiająca Coca-Cola",
    price: 5,
    image: "/images/drinks-bottles.jpg",
  },
  {
    id: "napoje-2",
    name: "Cola 1L",
    description: "Duża butelka Coca-Cola",
    price: 8,
    image: "/images/drinks-bottles.jpg",
  },
  {
    id: "napoje-3",
    name: "Woda 0.5L",
    description: "Woda mineralna niegazowana",
    price: 4,
    image: "/images/water-bottle.jpg",
  },
  {
    id: "napoje-4",
    name: "Woda 1L",
    description: "Duża butelka wody mineralnej",
    price: 6,
    image: "/images/water-bottle.jpg",
  },
  {
    id: "napoje-5",
    name: "Sok pomarańczowy 0.5L",
    description: "Świeży sok pomarańczowy",
    price: 6,
    image: "/images/fruit-juice.jpg",
  },
  {
    id: "napoje-6",
    name: "Sok jabłkowy 0.5L",
    description: "100% sok jabłkowy",
    price: 6,
    image: "/images/fruit-juice.jpg",
  },
]

export default function NapojePage() {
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Napoje</h1>
          <p className="text-lg text-muted-foreground text-pretty">Orzeźwiające napoje</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {napojeProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </>
  )
}
