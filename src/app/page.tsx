// Plik: src/app/page.tsx

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RestaurantStatus } from "@/components/restaurant-status"
import {
  ArrowRight,
  ChefHat, // Pozostawiłem ikony, bo są dość uniwersalne
  Sparkles,
  Heart,
  CreditCard,
  Smartphone,
  Wallet,
  Star,
  Gift,
  Truck,
  CheckCircle,
} from "lucide-react"

const whyUsFeatures = [
  {
    icon: ChefHat, // Można zmienić ikonę na bardziej "pizzową", np. Pizza, ale ChefHat pasuje
    title: "Świeże składniki",
    description: "Codziennie używamy tylko najświeższych warzyw, najwyższej jakości mięs i włoskich serów.",
  },
  {
    icon: Sparkles,
    title: "Sekretne receptury",
    description: "Nasze ciasto i sosy są przygotowywane według autorskich, tradycyjnych receptur, które zachwycą każdego.",
  },
  {
    icon: Heart,
    title: "Z pasją do pizzy",
    description: "Każdą pizzę pieczemy z dbałością o detale, kultywując pasję do doskonałego smaku i jakości.",
  },
]

export default function Home() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-4">
            <RestaurantStatus />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
            Najlepsza <span className="text-accent">pizza</span> w mieście
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-2xl mx-auto text-pretty">
            Odkryj prawdziwy smak Ameryki w sercu Polski. Chrupiące ciasto, bogate składniki i niezapomniane doznania.
          </p>

          {/* Payment Methods Info */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-accent" />
              <span>Karta</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-accent" />
              <span>BLIK</span>
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-accent" />
              <span>Gotówka przy odbiorze</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6">
              <Link href="/menu">
                Zamów online
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
              <Link href="/o-nas">Poznaj nas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Delivery Info Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <Card className="border-accent/20 bg-card">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Truck className="h-8 w-8 text-accent" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 text-balance">
                  Dostawa pod wskazany <span className="text-accent">adres</span>
                </h2>
                <p className="text-muted-foreground text-lg text-pretty">
                  Zamów online i ciesz się najlepszą pizzą prosto pod Twoje drzwi. Dostarczamy świeże dania w
                  całym mieście.
                </p>
              </div>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/zamowienie">Zamów teraz</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Loyalty Program Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Program <span className="text-accent">Lojalnościowy</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Dołącz do naszego programu i ciesz się wyjątkowymi korzyściami
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          <Card className="border-accent/20 bg-card hover:border-accent/50 transition-all">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Gift className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-balance">Co 5. pizza gratis!</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    Zaloguj się do swojego konta i po 4 zamówionych pizzach, piątą otrzymasz za darmo! Akumuluj
                    punkty i oszczędzaj.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-card hover:border-accent/50 transition-all">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Star className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-balance">Dodatkowe promocje</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    Załóż konto już dziś i otrzymuj ekskluzywne zniżki, wczesny dostęp do nowości oraz specjalne oferty
                    dostępne tylko dla członków programu.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Dlaczego my Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Dlaczego <span className="text-accent">my</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            W Pizza Paradiso łączymy prawdziwie amerykański smak z polską gościnnością, by dostarczyć Ci niezapomniane wrażenia.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {whyUsFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="border-border bg-card hover:border-accent/50 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-balance">{feature.title}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Opinie naszych <span className="text-accent">gości</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Zobacz, co mówią o nas miłośnicy pizzy
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          <Card className="border-border bg-card hover:border-accent/50 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">
                "Absolutnie najlepsza pizza w Warszawie! Chrupiące ciasto, idealne proporcje składników i ten ser...
                Jestem stałym klientem od otwarcia i nigdy się nie zawiodłem."
              </p>
              <div>
                <p className="font-semibold">Anna K.</p>
                <p className="text-sm text-muted-foreground">Miłośniczka pizzy</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:border-accent/50 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">
                "Pierwszy raz zamawiałem i jestem pod wrażeniem! Duże, sycące pizze, wszystko świeże i dostawa punktualna.
                Na pewno będę zamawiał częściej, a zwłaszcza tę z pepperoni!"
              </p>
              <div>
                <p className="font-semibold">Marcin W.</p>
                <p className="text-sm text-muted-foreground">Nowy klient</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:border-accent/50 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 text-pretty leading-relaxed">
                "Rewelacyjne! Sos pomidorowy to jest to! Pizza Capricciosa zawsze idealnie wypieczona, a obsługa bardzo
                miła. Polecam wszystkim, którzy szukają prawdziwie amerykańskiego smaku!"
              </p>
              <div>
                <p className="font-semibold">Katarzyna M.</p>
                <p className="text-sm text-muted-foreground">Zadowolona klientka</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <Card className="border-accent/20 bg-card overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=1200"
                alt="Pizza Paradiso - menu i zamówienia"
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
                Gotowy na <span className="text-accent">smakową podróż</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Przejrzyj nasze menu i zamów swoją ulubioną pizzę. Dostarczamy świeżość i smak prosto do Ciebie.
              </p>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/menu">
                  Zobacz menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </div>
        </Card>
      </section>
    </>
  )
}