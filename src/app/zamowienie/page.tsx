// Plik: src/app/zamowienie/page.tsx - ZMODYFIKOWANA WERSJA

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, ShoppingBag } from "lucide-react"
import { menuCategories } from "@/app/menu/menu-data" 

export default function ZamowieniePage() {

  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Zamów <span className="text-accent">online</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Wybierz kategorię i dodaj swoje ulubione pizze do koszyka
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8 max-w-5xl mx-auto">
          {menuCategories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.id} href={`/menu/${category.id}`}> 
                <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-accent/50 h-full">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={
                        category.id === "pizza"
                          ? "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
                          : category.id === "premium-pizza"
                            ? "https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&q=80&w=800"
                          : category.id === "wrapy-calzone"
                            ? "/images/wrapy.jpg"
                          : category.id === "lunch-box"
                            ? "/images/lunch-boxy.png"
                          : category.id === "salatki"
                            ? "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800"
                          : category.id === "zestawy-rodzinne"
                            ? "/images/zestaw-rodzinny.png"
                          : category.id === "napoje"
                            ? "/images/napoje.png"
                          : "/images/dodatki.png"
                      }
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-accent">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold mb-1 text-balance">{category.name}</h2>
                          <p className="text-muted-foreground text-pretty text-sm">{category.description}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-6 w-6 text-accent transition-transform group-hover:translate-x-1 flex-shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">Wybierz kategorię, aby rozpocząć zamówienie</p>
        </div>
      </main>
    </>
  )
}