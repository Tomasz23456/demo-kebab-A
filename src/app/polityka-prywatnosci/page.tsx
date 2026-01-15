// Plik: src/app/polityka-prywatnosci/page.tsx

import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { RESTAURANT_CONFIG } from "@/config/restaurant" // Importuj RESTAURANT_CONFIG

export default function PolitykaPrywatnosciPage() {
  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16 flex-1">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
            Polityka <span className="text-accent">prywatności</span>
          </h1>

          <Card className="border-border bg-card">
            <CardContent className="p-8 md:p-12 space-y-6">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">1. Informacje ogólne</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych przekazanych
                  przez Użytkowników w związku z korzystaniem z usług świadczonych przez {RESTAURANT_CONFIG.name}.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">2. Administrator danych</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Administratorem danych osobowych jest {RESTAURANT_CONFIG.name}, ul. Sosnowa 15, 01-234 Warszawa, Polska.
                  Kontakt z Administratorem: kontakt@pizzaparadiso.pl
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">3. Rodzaj przetwarzanych danych</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Przetwarzamy następujące dane osobowe: imię i nazwisko, adres e-mail, numer telefonu, adres
                  dostawy, dane dotyczące zamówień oraz inne dane dobrowolnie przekazane przez Użytkownika.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">4. Cel przetwarzania danych</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Dane osobowe są przetwarzane w celu realizacji zamówień, obsługi klienta, kontaktu z klientem oraz
                  wypełnienia obowiązków prawnych wynikających z przepisów prawa.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">5. Podstawa prawna przetwarzania</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Przetwarzanie danych odbywa się na podstawie zgody Użytkownika, wykonania umowy oraz wypełnienia
                  obowiązków prawnych ciążących na Administratorze.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">6. Prawa Użytkownika</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Użytkownik ma prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia
                  przetwarzania, wniesienia sprzeciwu wobec przetwarzania oraz przenoszenia danych. W celu realizacji
                  powyższych praw należy skontaktować się z Administratorem.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">7. Okres przechowywania danych</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Dane osobowe są przechowywane przez okres niezbędny do realizacji celów, dla których zostały
                  zebrane, lub przez okres wymagany przepisami prawa.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">8. Bezpieczeństwo danych</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Administrator stosuje odpowiednie środki techniczne i organizacyjne zapewniające ochronę danych
                  osobowych przed nieuprawnionym dostępem, utratą lub zniszczeniem.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">9. Zmiany w Polityce Prywatności</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  Administrator zastrzega sobie prawo do wprowadzania zmian w niniejszej Polityce Prywatności. O
                  wszelkich zmianach Użytkownicy będą informowani poprzez publikację zaktualizowanej wersji na stronie
                  internetowej.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-balance">10. Kontakt</h2>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  W przypadku pytań dotyczących przetwarzania danych osobowych prosimy o kontakt: kontakt@pizzaparadiso.pl
                </p>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}