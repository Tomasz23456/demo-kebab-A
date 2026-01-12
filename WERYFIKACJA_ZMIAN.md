# 🔍 Jak Sprawdzić Czy Wprowadzone Zmiany Są Prawidłowe

## Dla Początkujących - Krok po Kroku

---

## ✅ 1. Sprawdzenie czy Projekt się Kompiluje (NAJWAŻNIEJSZE)

### Co to oznacza?
Kompilacja to proces, który zamienia Twój kod TypeScript/React na kod JavaScript, który może działać w przeglądarce.

### Jak to zrobić:

**Opcja A: W Terminalu (Command Prompt/PowerShell)**
1. Otwórz terminal w folderze projektu
2. Wpisz:
```bash
npm run build
```

**Co powinieneś zobaczyć:**
- ✅ `✓ Compiled successfully` - znaczy że wszystko OK!
- ✅ Lista wszystkich stron (routes) bez błędów
- ❌ Jeśli zobaczysz `Error:` lub błędy - coś jest nie tak

**Jeśli są błędy:**
- Przeczytaj komunikat błędu - powie Ci gdzie jest problem
- Sprawdź nazwę pliku i numer linii (np. `src/app/menu-data.ts:45`)

---

## ✅ 2. Uruchomienie Aplikacji w Trybie Deweloperskim

### Jak to zrobić:
W terminalu wpisz:
```bash
npm run dev
```

**Co powinieneś zobaczyć:**
```
▲ Next.js 16.1.1
✓ Ready in 2.5s
○ Local: http://localhost:3000
```

### Teraz otwórz przeglądarkę:
1. Idź na: `http://localhost:3000`
2. Aplikacja powinna się załadować bez błędów

**⚠️ Sprawdź w Konsoli Przeglądarki:**
- Naciśnij `F12` (lub prawy przycisk → "Zbadaj element")
- Idź do zakładki "Console"
- ❌ **Czerwone błędy** = coś nie działa
- ⚠️ **Żółte ostrzeżenia** = mniejsze problemy (można czasem zignorować)
- ✅ **Brak błędów** = wszystko OK!

---

## ✅ 3. Testowanie Głównych Funkcjonalności

### A. Strona Główna
- [ ] Otwórz `http://localhost:3000`
- [ ] Strona się załadowała?
- [ ] Wszystkie obrazy się wyświetlają?

### B. Menu i Produkty
- [ ] Kliknij "Menu" w nawigacji
- [ ] Lista produktów się wyświetla?
- [ ] Kliknij "Zamów online"
- [ ] Widzisz karty kategorii (Kebab, Tortilla, Box, etc.)?
- [ ] Kliknij kategorię (np. "Kebab")
- [ ] Widzisz produkty z obrazami?
- [ ] Każdy produkt ma przycisk "Dodaj do koszyka"?

### C. Koszyk
- [ ] Kliknij "Dodaj do koszyka" na jakimś produkcie
- [ ] W prawym górnym rogu pojawiła się liczba przy ikonie koszyka?
- [ ] Kliknij ikonę koszyka
- [ ] Widzisz produkt w koszyku?
- [ ] Możesz zmienić ilość (plus/minus)?
- [ ] Możesz usunąć produkt?

**⚠️ WAŻNY TEST - Persystencja Koszyka:**
- [ ] Dodaj coś do koszyka
- [ ] Odśwież stronę (F5)
- [ ] **Czy produkty pozostały w koszyku?** ✅ (To była jedna ze zmian!)

### D. Logowanie/Rejestracja
- [ ] Kliknij "Zaloguj / Zarejestruj" w nawigacji
- [ ] Otwiera się panel?
- [ ] Możesz przełączać między "Logowanie" i "Rejestracja"?
- [ ] Spróbuj się zarejestrować (dowolne dane)
- [ ] Po rejestracji widzisz swoje imię w nagłówku?
- [ ] Wyloguj się
- [ ] Znowu widzisz "Zaloguj / Zarejestruj"?

### E. Status Restauracji
- [ ] Na stronie głównej widzisz wskaźnik "Otwarte teraz" / "Zamknięte teraz"?
- [ ] Kolor kropki jest prawidłowy (zielony = otwarte, czerwony = zamknięte)?

---

## ✅ 4. Sprawdzenie Linter (Narzędzie do Sprawdzania Kodu)

### Jak to zrobić:
```bash
npm run lint
```

**Co powinieneś zobaczyć:**
- ✅ Brak błędów lub tylko ostrzeżenia (warnings)
- ❌ Jeśli są błędy - sprawdź komunikat

**Przykład dobrego wyniku:**
```
✓ No ESLint warnings or errors
```

**Przykład złego wyniku:**
```
✖ Error: Unexpected token
```

---

## ✅ 5. Sprawdzenie TypeScript (Sprawdzanie Typów)

### Jak to zrobić:
```bash
npx tsc --noEmit
```

**Co to robi:**
- Sprawdza czy wszystkie typy są poprawne
- Nie generuje plików, tylko sprawdza błędy

**Co powinieneś zobaczyć:**
- ✅ Brak błędów = wszystko OK
- ❌ Lista błędów z nazwami plików i liniami

---

## ✅ 6. Testowanie na Różnych Szerokościach Ekranu

### Mobile (< 768px):
- [ ] Hamburger menu działa?
- [ ] Wszystkie elementy są widoczne?
- [ ] Nic się nie nakłada?

### Tablet (768px - 1024px):
- [ ] Menu nawigacyjne jest widoczne? (to była jedna z poprawek!)
- [ ] Przyciski są czytelne?

### Desktop (> 1024px):
- [ ] Wszystkie elementy są na miejscu?
- [ ] Menu jest wyśrodkowane?

**Jak to sprawdzić:**
1. W przeglądarce naciśnij `F12`
2. Kliknij ikonę urządzenia mobilnego (lub `Ctrl+Shift+M`)
3. Zmieniaj szerokość ekranu i sprawdzaj

---

## ✅ 7. Sprawdzenie Konsoli Przeglądarki (F12)

### Otwórz DevTools:
- `F12` lub prawy przycisk → "Zbadaj element"

### Sprawdź zakładki:

**A. Console:**
- ❌ Czerwone błędy = problem
- ⚠️ Żółte ostrzeżenia = często można zignorować
- ✅ Brak błędów = OK!

**B. Network:**
- Otwórz stronę z produktami
- Sprawdź czy wszystkie obrazy się ładują (status 200 = OK, 404 = brak obrazu)

**C. Application / Storage:**
- Sprawdź "Local Storage"
- Powinieneś widzieć:
  - `kebab_house_cart` - koszyk (po dodaniu produktów)
  - `user` - dane użytkownika (po zalogowaniu)

---

## ⚠️ Najczęstsze Problemy i Rozwiązania

### Problem 1: "Module not found" / "Cannot find module"
**Co to oznacza:** Nie można znaleźć pliku lub importu

**Rozwiązanie:**
- Sprawdź czy plik istnieje
- Sprawdź czy nazwa pliku jest poprawna (duże/małe litery!)
- Sprawdź czy ścieżka importu jest poprawna

### Problem 2: "Cannot read property of undefined"
**Co to oznacza:** Próbujesz użyć czegoś, czego nie ma

**Rozwiązanie:**
- Sprawdź czy dane są załadowane przed użyciem
- Dodaj sprawdzenie `if (data)` przed użyciem

### Problem 3: Błędy TypeScript
**Co to oznacza:** Typy się nie zgadzają

**Rozwiązanie:**
- Przeczytaj komunikat błędu - powie Ci dokładnie co jest nie tak
- Sprawdź interfejsy w plikach `.ts` i `.tsx`

### Problem 4: Obrazy się nie ładują
**Co to oznacza:** Błędna ścieżka do obrazu

**Rozwiązanie:**
- Sprawdź czy obraz istnieje w `/public/images/`
- Sprawdź czy ścieżka w kodzie jest poprawna (np. `/images/nazwa.png`)

---

## 📋 Checklist Po Refaktoryzacji

Przejdź przez wszystkie punkty i zaznacz co działa:

### Funkcjonalność:
- [ ] Strona główna się ładuje
- [ ] Menu działa
- [ ] Produkty się wyświetlają z obrazami
- [ ] Dodawanie do koszyka działa
- [ ] Koszyk zachowuje się po odświeżeniu (NOWA FUNKCJA!)
- [ ] Logowanie/Rejestracja działa
- [ ] Status restauracji się wyświetla

### Responsywność:
- [ ] Mobile - hamburger menu działa
- [ ] Tablet - menu nawigacyjne widoczne (POPRAWKA!)
- [ ] Desktop - wszystko na miejscu

### Techniczne:
- [ ] `npm run build` - kompiluje się bez błędów
- [ ] `npm run lint` - brak błędów
- [ ] Konsola przeglądarki - brak czerwonych błędów
- [ ] Obrazy się ładują (Network tab)

---

## 🎯 Co Jeśli Coś Nie Działa?

### Krok 1: Przeczytaj Błąd
- Błędy zawsze mówią gdzie jest problem
- Sprawdź nazwę pliku i numer linii

### Krok 2: Sprawdź Czy Uruchomiłeś `npm run dev`
- Aplikacja musi być uruchomiona w terminalu

### Krok 3: Wyczyść Cache
```bash
# Zatrzymaj serwer (Ctrl+C w terminalu)
# Potem:
rm -rf .next
npm run dev
```

### Krok 4: Sprawdź Czy Zainstalowałeś Zależności
```bash
npm install
```

### Krok 5: Sprawdź Konsolę Przeglądarki
- Naciśnij F12 → Console
- Przeczytaj błędy

---

## 💡 Przydatne Komendy - Szybka Referencja

```bash
# Uruchom aplikację w trybie deweloperskim
npm run dev

# Zbuduj aplikację (sprawdza błędy)
npm run build

# Sprawdź kod (linter)
npm run lint

# Sprawdź typy TypeScript
npx tsc --noEmit

# Zainstaluj zależności (jeśli coś brakuje)
npm install
```

---

## ✅ Podsumowanie - Co Zostało Zmienione

### ✅ Naprawione:
1. **Duplikacja danych** - teraz produkty są tylko w `menu-data.ts`
2. **Persystencja koszyka** - koszyk nie znika po odświeżeniu
3. **Konfiguracja** - godziny i ceny w jednym miejscu (`restaurant.ts`)
4. **Error handling** - lepsze zabezpieczenie przed błędami
5. **Czytelność kodu** - mniejsze, lepiej zorganizowane pliki

### ✅ Bez Zmian:
- Wygląd aplikacji (UI)
- Funkcjonalność (co działało, nadal działa)
- Zachowanie użytkownika

---

## 🎓 Dla Początkujących - Co Dalej?

### Dobra Praktyka:
1. **Zawsze uruchamiaj `npm run build` przed commitowaniem** - sprawdza czy wszystko działa
2. **Sprawdzaj konsolę przeglądarki** - pokazuje błędy w czasie rzeczywistym
3. **Testuj funkcjonalności** - nie tylko czy się kompiluje, ale czy działa

### Gdzie Szukać Pomocy:
- Błędy kompilacji → przeczytaj komunikat, zwykle mówi co jest nie tak
- Błędy w przeglądarce → F12 → Console
- TypeScript errors → komunikat powie Ci gdzie i co poprawić

---

**Jeśli wszystko przechodzi ✅ - możesz być spokojny, refaktoryzacja jest OK! 🎉**
