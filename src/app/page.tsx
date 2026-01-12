import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RestaurantStatus } from "@/components/restaurant-status"
import {
  ArrowRight,
  ChefHat,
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
    icon: ChefHat,
    title: "Świeże mięso",
    description: "Codziennie przygotowujemy mięso z najlepszych składników, dbając o najwyższą jakość każdego dania.",
  },
  {
    icon: Sparkles,
    title: "Własne sosy",
    description: "Nasze sosy są przygotowywane według tradycyjnej receptury - tajemnicą smaku jest sekretna mieszanka przypraw.",
  },
  {
    icon: Heart,
    title: "Z pasją i tradycją",
    description: "Każde danie przygotowujemy z dbałością o detale, kultywując tradycję i dodając własną pasję do gotowania.",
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
            Najlepszy <span className="text-accent">kebab</span> w mieście
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-2xl mx-auto text-pretty">
            Odkryj prawdziwy smak tradycji. Świeże składniki, własne sosy i pasja w każdym kęsie.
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
                  Zamów online i ciesz się najlepszym kebabem prosto pod Twoje drzwi. Dostarczamy świeże dania w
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
                  <h3 className="text-2xl font-bold mb-2 text-balance">5-ty kebab gratis</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    Zaloguj się do swojego konta i po 4 zamówionych kebabach, piąty otrzymasz za darmo! Akumuluj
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
            W Kebab House łączymy tradycję z pasją, aby dostarczyć Ci niezapomniane wrażenia smakowe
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
            Zobacz, co mówią o nas nasi klienci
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
                "Najlepszy kebab w całym mieście! Świeże mięso, pyszne sosy i zawsze szybka obsługa. Jestem stałym
                klientem od roku i nigdy się nie zawiodłem."
              </p>
              <div>
                <p className="font-semibold">Anna K.</p>
                <p className="text-sm text-muted-foreground">Stały klient</p>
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
                "Pierwszy raz zamawiałem i jestem pod wrażeniem! Duże porcje, wszystko świeże i dostawa punktualna.
                Na pewno będę zamawiał częściej."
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
                "Rewelacyjne! Własne sosy to jest to! Kebab w bułce zawsze idealnie przygotowany, a obsługa bardzo
                miła. Polecam wszystkim!"
              </p>
              <div>
                <p className="font-semibold">Katarzyna M.</p>
                <p className="text-sm text-muted-foreground">Zadowolony klient</p>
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
                src="/images/CTA.png"
                alt="Kebab House - menu i zamówienia"
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
                Gotowy na <span className="text-accent">smakową podróż</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Przejrzyj nasze menu i zamów swoje ulubione dania. Dostarczamy świeżość i smak prosto do Ciebie.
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
