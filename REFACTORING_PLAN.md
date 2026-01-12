# Plan Refaktoryzacji - Kebab House

## 📋 Cel
Poprawa czytelności, zmniejszenie złożoności, eliminacja duplikacji przy zachowaniu 100% zgodności funkcjonalnej.

## 🎯 Zasady
- ✅ Małe, bezpieczne kroki (max 1-2 pliki na krok)
- ✅ Testowanie po każdym kroku
- ✅ Bez zmian w zachowaniu
- ✅ Unikanie overengineeringu
- ✅ Możliwość rollback na każdym etapie

---

## FAZA 1: ELIMINACJA DUPLIKACJI DANYCH (Najwyższy priorytet)

### Krok 1.1: Rozszerzenie menu-data.ts o obrazy
**Plik**: `src/app/menu/menu-data.ts`  
**Czas**: ~30 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Dodać pole `image: string` do interfejsu `MenuItem`
2. Dodać obrazy do każdego produktu w `menuCategories`
3. Użyć istniejących ścieżek z `/images/`
4. Zweryfikować, że wszystkie obrazy istnieją w `/public/images/`

**Test**:
- Sprawdzić, że TypeScript kompiluje bez błędów
- Zweryfikować, że wszystkie kategorie mają produkty z obrazami

**Rollback**: Revert commit lub przywrócić wersję bez pola `image`

---

### Krok 1.2: Utworzenie helpera do mapowania kategorii → produkty
**Plik**: `src/lib/menu-helpers.ts` (nowy)  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Utworzyć funkcję `getProductsByCategory(categoryId: string): Product[]`
2. Funkcja powinna iterować przez `menuCategories`, znaleźć kategorię i zwrócić jej `items`
3. Dodać mapowanie: `categoryId` → produkty z obrazami (merge z `menu-data.ts`)

**Kod struktury**:
```typescript
import { menuCategories } from '@/app/menu/menu-data'

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export function getProductsByCategory(categoryId: string): Product[] {
  // Logika mapowania
}
```

**Test**:
- Unit test lub ręczne sprawdzenie dla każdej kategorii
- Sprawdzić edge case: nieistniejąca kategoria → pusty array

**Rollback**: Usunąć plik, kod wróci do poprzedniego stanu

---

### Krok 1.3: Refaktoryzacja [category]/page.tsx - użycie helpera
**Plik**: `src/app/zamowienie/[category]/page.tsx`  
**Czas**: ~15 min  
**Ryzyko**: Niskie (tylko refaktoryzacja, nie zmiana logiki)  

**Akcje**:
1. Usunąć wszystkie hardcoded arrays (`kebabProducts`, `tortillaProducts`, etc.)
2. Usunąć `allProducts` mapping object
3. Zaimportować `getProductsByCategory` z helpera
4. Użyć `getProductsByCategory(category)` zamiast `allProducts[category]`
5. Dodać fallback dla nieistniejących kategorii (404 page)

**Przed**:
```typescript
const allProducts = { kebab: kebabProducts, ... }
const products = allProducts[category]
```

**Po**:
```typescript
const products = getProductsByCategory(category)
```

**Test**:
- Przetestować każdą kategorię w przeglądarce
- Sprawdzić 404 dla nieistniejącej kategorii
- Zweryfikować, że obrazy się wyświetlają

**Rollback**: Revert commit

---

### Krok 1.4: Usunięcie nieużywanych plików kategorii (jeśli potwierdzone)
**Pliki**: `src/app/menu/kebab/page.tsx`, `src/app/menu/tortilla/page.tsx`, etc.  
**Czas**: ~10 min  
**Ryzyko**: Średnie (trzeba potwierdzić, że nie są używane)  

**Akcje**:
1. Sprawdzić w kodzie, czy istnieją linki do `/menu/kebab`, `/menu/tortilla`, etc.
2. Sprawdzić w Google Analytics/Logs (jeśli dostępne)
3. Jeśli nieużywane → usunąć pliki
4. Jeśli używane → zintegrować z nowym systemem w Krok 1.5

**Test**:
- Sprawdzić, że aplikacja działa bez tych plików
- Sprawdzić 404 dla starych ścieżek (jeśli oczekiwane)

**Rollback**: Przywrócić pliki z git

---

## FAZA 2: PODZIAŁ DUŻYCH KOMPONENTÓW

### Krok 2.1: Wydzielenie AuthSheetContent do osobnego pliku
**Plik źródłowy**: `src/components/navigation.tsx`  
**Nowy plik**: `src/components/auth-sheet-content.tsx`  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Skopiować funkcję `AuthSheetContent` do nowego pliku
2. Dodać eksport
3. Przenieść potrzebne imports (useState, Button, etc.)
4. W `navigation.tsx`: usunąć funkcję, dodać import
5. Upewnić się, że wszystkie zależności są zaimportowane w nowym pliku

**Test**:
- Otworzyć auth sheet w przeglądarce
- Przetestować logowanie/rejestrację
- Sprawdzić, że wszystko działa identycznie

**Rollback**: Revert commit, funkcja wróci do navigation.tsx

---

### Krok 2.2: Wydzielenie Mobile Navigation
**Plik źródłowy**: `src/components/navigation.tsx`  
**Nowy plik**: `src/components/mobile-navigation.tsx`  
**Czas**: ~25 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Utworzyć komponent `MobileNavigation` z props:
   - `links`, `pathname`, `totalItems`, `user`, `showAuthSheet`, `setShowAuthSheet`, `handleLogout`
2. Przenieść cały blok `<div className="md:hidden">...</div>`
3. W `Navigation.tsx` użyć `<MobileNavigation ... />`

**Test**:
- Przetestować mobile navigation na różnych szerokościach
- Sprawdzić, że hamburger menu działa
- Sprawdzić auth sheet w mobile view

**Rollback**: Revert commit

---

### Krok 2.3: Wydzielenie Desktop Navigation
**Plik źródłowy**: `src/components/navigation.tsx`  
**Nowy plik**: `src/components/desktop-navigation.tsx`  
**Czas**: ~30 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Utworzyć komponent `DesktopNavigation` z props (podobnie jak Mobile)
2. Przenieść blok `<div className="hidden md:flex">...</div>`
3. W `Navigation.tsx` użyć `<DesktopNavigation ... />`

**Test**:
- Przetestować desktop navigation
- Sprawdzić responsive breakpoints (md, lg, xl)
- Zweryfikować wszystkie interakcje

**Rollback**: Revert commit

---

### Krok 2.4: Refaktoryzacja Navigation.tsx - tylko orchestracja
**Plik**: `src/components/navigation.tsx`  
**Czas**: ~15 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Po Krokach 2.1-2.3, `Navigation.tsx` powinien mieć tylko:
   - Hooks (usePathname, useCart, useAuth)
   - Stan lokalny (showAuthSheet)
   - Definicję links
   - Renderowanie `<MobileNavigation />` i `<DesktopNavigation />`
2. Usunąć wszystkie zagnieżdżone komponenty
3. Kod powinien być < 100 linii

**Test**:
- Pełny test nawigacji (mobile + desktop)
- Wszystkie funkcjonalności działają

**Rollback**: Revert commit

---

## FAZA 3: DODANIE PERSYSTENCJI KOSZYKA

### Krok 3.1: Dodanie localStorage do CartContext
**Plik**: `src/contexts/cart-context.tsx`  
**Czas**: ~30 min  
**Ryzyko**: Średnie (localStorage może być disabled)  

**Akcje**:
1. Dodać `useEffect` do zapisu do localStorage przy każdej zmianie `cartItems`
2. Dodać `useEffect` do odczytu z localStorage przy mount
3. Dodać try-catch dla localStorage (może być disabled)
4. Użyć klucza: `"kebab_house_cart"` (zgodnie z konwencją auth-context)

**Struktura**:
```typescript
// Zapisz
useEffect(() => {
  try {
    localStorage.setItem('kebab_house_cart', JSON.stringify(cartItems))
  } catch (error) {
    console.warn('Failed to save cart to localStorage', error)
  }
}, [cartItems])

// Odczytaj
useEffect(() => {
  try {
    const stored = localStorage.getItem('kebab_house_cart')
    if (stored) {
      setCartItems(JSON.parse(stored))
    }
  } catch (error) {
    console.warn('Failed to load cart from localStorage', error)
  }
}, [])
```

**Test**:
- Dodać produkty do koszyka
- Odświeżyć stronę → koszyk powinien być zachowany
- Przetestować z wyłączonym localStorage (try incognito z disabled storage)
- Sprawdzić, że aplikacja działa nawet jeśli localStorage fail

**Rollback**: Revert commit, koszyk wróci do memory-only

---

### Krok 3.2: Walidacja danych z localStorage (opcjonalnie)
**Plik**: `src/contexts/cart-context.tsx`  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Utworzyć funkcję `validateCartItem(item: any): CartItem | null`
2. Sprawdzić wymagane pola (id, name, price, quantity, etc.)
3. W odczycie localStorage: zwalidować każdy item, odrzucić niepoprawne
4. Logować warning dla niepoprawnych danych

**Test**:
- Zepsuć dane w localStorage ręcznie
- Sprawdzić, że aplikacja nie crashuje
- Sprawdzić, że niepoprawne dane są ignorowane

**Rollback**: Usunąć walidację, wrócić do prostego JSON.parse

---

## FAZA 4: KONFIGURACJA ZAMIAST HARDCODE

### Krok 4.1: Utworzenie pliku konfiguracji restauracji
**Nowy plik**: `src/config/restaurant.ts`  
**Czas**: ~15 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Utworzyć obiekt konfiguracji:
```typescript
export const RESTAURANT_CONFIG = {
  openingHours: {
    weekdays: { open: 11, close: 22 },
    weekend: { open: 12, close: 23 }
  },
  deliveryFee: 5,
  // Można dodać więcej w przyszłości
}
```

**Test**:
- Sprawdzić kompilację TypeScript

**Rollback**: Usunąć plik

---

### Krok 4.2: Refaktoryzacja use-restaurant-status.ts
**Plik**: `src/hooks/use-restaurant-status.ts`  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Zaimportować `RESTAURANT_CONFIG`
2. Zamienić hardcoded wartości (11, 22, 12, 23) na wartości z config
3. Usunąć komentarze z magic numbers

**Test**:
- Sprawdzić, że status restauracji działa identycznie
- Przetestować różne godziny (można zmienić system time w dev)

**Rollback**: Revert commit

---

### Krok 4.3: Refaktoryzacja koszyk/page.tsx - koszt dostawy
**Plik**: `src/app/koszyk/page.tsx`  
**Czas**: ~10 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Zaimportować `RESTAURANT_CONFIG`
2. Zamienić `const delivery = orderType === "dostawa" ? 5 : 0` na użycie config

**Test**:
- Sprawdzić, że koszt dostawy jest poprawny
- Zmienić config i sprawdzić, że się aktualizuje

**Rollback**: Revert commit

---

### Krok 4.4: Usunięcie duplikacji logiki statusu (opcjonalnie)
**Plik**: `src/components/restaurant-status.tsx`  
**Czas**: ~15 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Sprawdzić, czy `RestaurantStatus` jest używany (grep w projekcie)
2. Jeśli używany → refaktoryzować, żeby używał `useRestaurantStatus` hook
3. Jeśli nieużywany → usunąć plik

**Test**:
- Sprawdzić, że komponent działa identycznie (jeśli używany)

**Rollback**: Revert commit

---

## FAZA 5: ERROR HANDLING I BEZPIECZEŃSTWO

### Krok 5.1: Error handling w auth-context.tsx
**Plik**: `src/contexts/auth-context.tsx`  
**Czas**: ~25 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Owinąć `localStorage.getItem` i `JSON.parse` w try-catch
2. Dodać walidację struktury obiektu User (sprawdzić wymagane pola)
3. Dodać fallback (null jeśli błąd)
4. Logować warning (nie error - localStorage może być disabled)

**Test**:
- Zepsuć dane w localStorage
- Wyłączyć localStorage (devtools)
- Sprawdzić, że aplikacja działa

**Rollback**: Revert commit

---

### Krok 5.2: Error handling w [category]/page.tsx
**Plik**: `src/app/zamowienie/[category]/page.tsx`  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Dodać sprawdzenie: jeśli `getProductsByCategory` zwraca pusty array
2. Wyświetlić 404 page lub redirect do `/zamowienie`
3. Dodać `notFound()` z Next.js jeśli kategoria nie istnieje

**Test**:
- Przetestować `/zamowienie/nieistniejaca-kategoria`
- Sprawdzić, że wyświetla się 404 lub redirect

**Rollback**: Revert commit

---

### Krok 5.3: Walidacja w cart-context.tsx (dodatkowa ochrona)
**Plik**: `src/contexts/cart-context.tsx`  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Dodać walidację w `addToCart`: sprawdzić wymagane pola
2. Dodać walidację w `updateQuantity`: quantity >= 0, liczba całkowita
3. Dodać console.warn dla niepoprawnych danych (dev mode)

**Test**:
- Próbować dodać item bez wymaganych pól
- Próbować ustawić quantity < 0 lub nie-liczba
- Sprawdzić, że aplikacja nie crashuje

**Rollback**: Usunąć walidację

---

## FAZA 6: CZYSZCZENIE I OPTYMALIZACJA

### Krok 6.1: Usunięcie nieużywanych zmiennych
**Plik**: `src/components/navigation.tsx`  
**Czas**: ~5 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Usunąć `isMenuActive` (zdefiniowane, ale nieużywane - znalezione w analizie)
2. Sprawdzić inne nieużywane zmienne (ESLint powinien to wykryć)

**Test**:
- Sprawdzić kompilację
- Sprawdzić, że aplikacja działa

**Rollback**: Revert commit

---

### Krok 6.2: Usunięcie nieużywanych imports
**Czas**: ~10 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Uruchomić ESLint: `npm run lint`
2. Usunąć wszystkie nieużywane imports
3. Sprawdzić, czy wszystkie używane pakiety są faktycznie potrzebne

**Test**:
- Sprawdzić kompilację
- Sprawdzić, że aplikacja działa

**Rollback**: Revert commit

---

### Krok 6.3: Optymalizacja - useMemo dla obliczeń (opcjonalnie)
**Plik**: `src/app/koszyk/page.tsx`  
**Czas**: ~15 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Owinąć `subtotal` w `useMemo`
2. Owinąć `total` w `useMemo`
3. Dodać dependencies

**Uwaga**: To mikro-optymalizacja - zrobić tylko jeśli performance jest problemem

**Test**:
- Sprawdzić, że obliczenia są poprawne
- Sprawdzić React DevTools - powinno być mniej re-renderów

**Rollback**: Usunąć useMemo

---

## FAZA 7: DOKUMENTACJA I WERYFIKACJA

### Krok 7.1: Dodanie JSDoc do publicznych funkcji
**Pliki**: Wszystkie contexts, hooks, helpers  
**Czas**: ~30 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Dodać JSDoc do:
   - `useCart()`, `useAuth()`
   - `getProductsByCategory()`
   - `useRestaurantStatus()`
2. Opisać parametry, return type, przykłady użycia

**Test**:
- Sprawdzić, że TypeScript/IDE pokazuje dokumentację

**Rollback**: Usunąć JSDoc

---

### Krok 7.2: Aktualizacja README (jeśli istnieje)
**Plik**: `README.md`  
**Czas**: ~20 min  
**Ryzyko**: Niskie  

**Akcje**:
1. Dodać sekcję o architekturze
2. Opisać strukturę folderów
3. Dodać instrukcje development

**Rollback**: Revert commit

---

## HARMONOGRAM SUGEROWANY

### Tydzień 1: Faza 1 (Duplikacja) + Faza 2 (Podział komponentów)
- **Dzień 1-2**: Kroki 1.1-1.3 (eliminacja duplikacji danych)
- **Dzień 3**: Krok 1.4 (usunięcie starych plików - jeśli potwierdzone)
- **Dzień 4-5**: Faza 2 (podział Navigation)

### Tydzień 2: Faza 3 (Persystencja) + Faza 4 (Konfiguracja)
- **Dzień 1-2**: Faza 3 (localStorage w koszyku)
- **Dzień 3-4**: Faza 4 (konfiguracja)

### Tydzień 3: Faza 5 (Error Handling) + Faza 6 (Czyszczenie)
- **Dzień 1-2**: Faza 5 (error handling)
- **Dzień 3**: Faza 6 (czyszczenie)

### Tydzień 4: Faza 7 (Dokumentacja) + Testing
- **Dzień 1-2**: Dokumentacja
- **Dzień 3-5**: Pełne testowanie wszystkich funkcjonalności

---

## METRYKI SUKCESU

Po zakończeniu refaktoryzacji:

### Przed → Po
- **Duplikacja danych**: ~70% → 0%
- **Największy plik**: 400+ linii → <150 linii
- **Liczba miejsc z danymi produktów**: 3+ → 1
- **Error handling**: 0% → 100% critical paths
- **Persystencja koszyka**: Nie → Tak

### Weryfikacja
- ✅ Wszystkie testy manualne przechodzą
- ✅ Brak regresji funkcjonalnej
- ✅ Kod kompiluje się bez błędów/warnings
- ✅ ESLint bez błędów
- ✅ Brak console errors w przeglądarce

---

## ZASADY POSTĘPOWANIA PRZY REFAKTORYZACJI

1. **Jeden commit per krok** - łatwy rollback
2. **Test po każdym kroku** - nie przechodzić dalej jeśli coś nie działa
3. **Code review** (jeśli zespół) - przed merge
4. **Backup branch** - `git branch backup-before-refactoring`
5. **Dokumentowanie zmian** - w commit messages

---

## RYZYKA I MITIGACJE

| Ryzyko | Prawdopodobieństwo | Impact | Mitigacja |
|--------|-------------------|--------|-----------|
| Błąd w refaktoryzacji danych | Średnie | Wysokie | Test każdej kategorii po Kroku 1.3 |
| Problem z localStorage | Niskie | Średnie | Try-catch + fallback do memory |
| Breaking change w Navigation | Niskie | Wysokie | Test mobile + desktop po każdym podziale |
| Performance regression | Niskie | Średnie | Profile przed/po (React DevTools) |

---

## ROLLBACK PLAN

Jeśli refaktoryzacja spowoduje problemy:

1. **Pojedynczy krok**: `git revert <commit-hash>`
2. **Cała faza**: `git revert --no-commit <first-commit>..<last-commit>`
3. **Pełny rollback**: `git checkout backup-before-refactoring`
4. **Selektywny rollback**: Cherry-pick tylko działające kroki

---

## PODSUMOWANIE

Plan zakłada **7 faz, 20+ kroków**, każdy:
- ✅ Mały i bezpieczny
- ✅ Testowalny
- ✅ Możliwy do rollback
- ✅ Nie zmienia zachowania

**Czas szacowany**: 3-4 tygodnie (zależnie od dostępnego czasu)  
**Ryzyko całkowite**: Niskie (dzięki małym krokom i testowaniu)  
**Korzyści**: Znacznie lepszy kod, łatwiejsze utrzymanie, mniej błędów
