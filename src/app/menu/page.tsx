// Plik: src/app/menu/page.tsx - PRZYWRÓCONA WERSJA (Statyczna lista menu)

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { menuCategories } from "./menu-data" // menuCategories zaktualizowane o pizze

export default function MenuPage() {
  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Nasze <span className="text-accent">Menu</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Przejrzyj naszą pełną ofertę pysznych pizz i dodatków
          </p>
        </div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {menuCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.id} className="border-border bg-card">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl md:text-3xl font-bold mb-1 text-balance">{category.name}</h2>
                      <p className="text-sm text-muted-foreground text-pretty">{category.description}</p>
                    </div>
                  </div>
                  <Separator className="mb-6" />
                  <div className="space-y-3">
                    {category.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 py-2 rounded-md px-2 -mx-2" // Usunięto hover effect i transition
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-base md:text-lg text-balance">{item.name}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{item.description}</p>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0">
                          <span className="text-lg md:text-xl font-bold whitespace-nowrap">{item.price} zł</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </>
  )
}