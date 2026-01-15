// Plik: src/app/o-nas/page.tsx

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChefHat, Users, Award, Heart, Pizza } from "lucide-react" // Dodano ikonę Pizza

const values = [
  {
    icon: Pizza, // Zmieniono ikonę na Pizza
    title: "Pasja do pizzy",
    description:
      "Pizza to nie tylko nasza praca - to nasza pasja. Każda pizza jest starannie przygotowywana z najwyższą starannością, aby zapewnić Ci niezapomniane doświadczenie kulinarne. Stosujemy tradycyjne metody włoskie i amerykańskie, przekazywane z pokolenia na pokolenie.",
  },
  {
    icon: Award,
    title: "Autentyczne receptury",
    description:
      "Nasze przepisy mają swoje korzenie w autentycznej tradycji kuchni amerykańskiej i włoskiej. Każdy sos, każde ciasto jest wynikiem wieloletnich eksperymentów i doskonalenia. To połączenie tradycji z nowoczesnym podejściem do jakości.",
  },
  {
    icon: Heart,
    title: "Dbamy o lokalną społeczność",
    description:
      "Wierzymy, że prawdziwy smak powstaje wtedy, gdy czujemy więź z miejscem i ludźmi. Dlatego wspieramy lokalnych dostawców, angażujemy się w życie społeczności i dbamy o to, aby każdy nasz klient czuł się jak w domu.",
  },
  {
    icon: Users,
    title: "Tworzymy wspomnienia",
    description:
      "Nie chodzi tylko o jedzenie - chodzi o tworzenie chwil, które zostają z Tobą na zawsze. Każde spotkanie przy naszym stole to okazja do budowania więzi, dzielenia się radością i doświadczania autentycznego smaku.",
  },
]

export default function ONasPage() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            O <span className="text-accent">nas</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-pretty leading-relaxed">
            Witamy w Pizza Paradiso - miejscu, gdzie autentyczny smak amerykańskiej pizzy spotyka się z polską gościnnością.
          </p>
        </div>

        <div className="aspect-[16/9] rounded-lg overflow-hidden mb-16 max-w-5xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1600"
            alt="Pizza Paradiso - nasza kuchnia"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
              Nasza <span className="text-accent">historia</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Poznaj historię Pizza Paradiso - od rodzinnej pasji do ulubionej pizzerii
            </p>
          </div>

          {/* Story Timeline */}
          <div className="space-y-12">
            {/* Story Point 1 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <Card className="border-border bg-card h-full">
                  <CardContent className="p-8">
                    <div className="text-accent text-sm font-semibold mb-4">2018 - Początek</div>
                    <h3 className="text-2xl font-bold mb-4 text-balance">Z pasji do pizzy</h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">
                      Pizza Paradiso powstało z marzenia o przeniesieniu prawdziwego smaku amerykańskiej pizzy do Polski.
                      Zaczęliśmy od rodzinnego przepisu i małej kuchni, gdzie każdą pizzę piekliśmy z największą starannością,
                      dbając o każdy szczegół. Każdy kawałek to wynik pasji i miłości do kulinariów.
                    </p>
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 md:order-2">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src="/images/1onas.png"
                    alt="Początek Pizza Paradiso - mała kuchnia"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Story Point 2 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <img
                  src="/images/2onas.png"
                  alt="Wzrost Pizza Paradiso - lokalna społeczność"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <Card className="border-border bg-card h-full">
                  <CardContent className="p-8">
                    <div className="text-accent text-sm font-semibold mb-4">2020 - Rozwój</div>
                    <h3 className="text-2xl font-bold mb-4 text-balance">Rosnąca popularność</h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">
                      Dzięki wsparciu naszej lokalnej społeczności i zaangażowaniu całego zespołu, Pizza Paradiso stało
                      się miejscem, do którego wracają klienci nie tylko po wyborną pizzę, ale także po atmosferę,
                      która sprawia, że czują się jak w domu. Każdy kawałek to smak radości i zadowolenia.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Story Point 3 */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <Card className="border-border bg-card h-full">
                  <CardContent className="p-8">
                    <div className="text-accent text-sm font-semibold mb-4">2024 - Dzisiaj</div>
                    <h3 className="text-2xl font-bold mb-4 text-balance">Ulubiona pizzeria</h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">
                      Naszym celem jest nie tylko dostarczenie wyśmienitego posiłku, ale stworzenie doświadczenia, które
                      łączy ludzi i buduje wspomnienia. Każda pizza to historia pasji, tradycji i dbałości o najwyższą
                      jakość. Każdego dnia dążymy do doskonałości, byście mogli cieszyć się najlepszym smakiem.
                    </p>
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 md:order-2">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src="/images/3onas.png"
                    alt="Pizza Paradiso dzisiaj - tworzenie wspomnień"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Nasze <span className="text-accent">wartości</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            To, co wyróżnia Pizza Paradiso, to nasze zaangażowanie w to, co robimy i dbałość o każdy detal
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <Card key={value.title} className="border-border bg-card hover:border-accent/50 transition-all">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-6">
                    <Icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-balance">{value.title}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <Card className="border-accent/20 bg-card overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=1200"
                alt="Nasze menu - Pizza Paradiso"
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
                Gotowy na <span className="text-accent">smakową podróż</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
                Przejrzyj nasze bogate menu i odkryj smaki, które znamy już od lat. Od klasycznych pizz po świeże sałatki - mamy coś dla każdego. Zamów online lub odwiedź nas osobiście!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/menu">Zobacz pełne menu</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/zamowienie">Zamów teraz</Link>
                </Button>
              </div>
            </CardContent>
          </div>
        </Card>
      </section>
    </>
  )
}