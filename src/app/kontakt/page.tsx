// Plik: src/app/kontakt/page.tsx

import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock, Mail } from "lucide-react"

export default function KontaktPage() {
  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Kontakt</h1>
          <p className="text-lg text-muted-foreground text-pretty">Skontaktuj się z nami lub odwiedź nas osobiście</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8 max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Adres</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">
                    ul. Sosnowa 15
                    <br />
                    01-234 Warszawa
                    <br />
                    Polska
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Telefon</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    +48 789 123 456
                    <br />
                    <span className="text-sm">Czynne w godzinach otwarcia</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Godziny otwarcia</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Poniedziałek - Piątek: 11:00 - 22:00
                    <br />
                    Sobota - Niedziela: 12:00 - 23:00
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    kontakt@pizzaparadiso.pl
                    <br />
                    <span className="text-sm">Odpowiadamy w ciągu 24h</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="aspect-[16/9] w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.643573997917!2d21.012229!3d52.229676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a32c8f6a9!2sPlac%20Zamkowy%2C%2000-001%20Warszawa!5e0!3m2!1spl!2spl!4v1234567890123!5m2!1spl!2spl"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                title="Mapa lokalizacji Pizza Paradiso" // Zmieniono tytuł mapy
              />
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}