# Analiza Architektury Projektu - Kebab House

## 📋 Wykonane przez: Senior Software Engineer
## 📅 Data: 2025

---

## 1. OGÓLNA ARCHITEKTURA

### 1.1 Stack Technologiczny
- **Framework**: Next.js 16.0.10 (App Router)
- **React**: 19.2.0
- **Styling**: Tailwind CSS 4.1.9
- **TypeScript**: 5.x (strict mode)
- **UI Components**: Radix UI (primitives) + shadcn/ui pattern
- **Icons**: Lucide React
- **State Management**: React Context API

### 1.2 Wzorzec Architektoniczny
Projekt stosuje **hybrydowy wzorzec**:
- **Server Components** (domyślnie w Next.js App Router)
- **Client Components** (`"use client"`) dla interaktywności
- **Context API** dla globalnego state
- **File-based routing** (Next.js App Router)

### 1.3 Struktura Katalogów
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout z providerami
│   ├── page.tsx           # Homepage
│   ├── menu/              # Stare strony kategorii (prawdopodobnie nieużywane)
│   ├── zamowienie/        # Nowy system zamówień
│   ├── koszyk/            # Koszyk zakupów
│   └── [inne strony]/
├── components/            # Komponenty UI
│   ├── ui/               # Podstawowe komponenty (shadcn/ui)
│   └── [komponenty biznesowe]
├── contexts/             # React Context providers
├── hooks/                # Custom React hooks
└── lib/                  # Utilities
```

---

## 2. ODPOWIEDZIALNOŚĆ POSZCZEGÓLNYCH PLIKÓW

### 2.1 Warstwa Danych

#### `src/app/menu/menu-data.ts`
- **Odpowiedzialność**: Centralne źródło danych menu (kategorie i produkty)
- **Typ**: TypeScript module export
- **Zawartość**: Definicje `MenuCategory[]` i `MenuItem[]`
- **Uwaga**: Zawiera tylko podstawowe informacje (brak obrazów!)

#### `src/contexts/cart-context.tsx`
- **Odpowiedzialność**: Globalny stan koszyka zakupów
- **State**: Array `CartItem[]` w React state (pamięć)
- **Funkcjonalność**: CRUD operacje na koszyku
- **Problemy**: 
  - ❌ Brak persystencji (localStorage/sessionStorage)
  - ❌ Koszyk tracony po odświeżeniu strony
  - ❌ Brak synchronizacji między kartami przeglądarki

#### `src/contexts/auth-context.tsx`
- **Odpowiedzialność**: Zarządzanie autentykacją użytkownika
- **State**: Obiekt `User | null`
- **Funkcjonalność**: Login, register, logout (DEMO - bez backendu)
- **Problemy**:
  - ❌ Brak walidacji hasła
  - ❌ Brak error handling
  - ❌ Hardcoded logika autoryzacji
  - ⚠️ localStorage bez obsługi SSR (może powodować hydration errors)

### 2.2 Warstwa Komponentów

#### `src/components/navigation.tsx`
- **Odpowiedzialność**: Główna nawigacja (400+ linii kodu!)
- **Złożoność**: Bardzo wysoka - łączy logikę mobile/desktop/auth/cart
- **Problemy**:
  - ❌ Zbyt duża odpowiedzialność (SRP violation)
  - ❌ Zagnieżdżone komponenty (AuthSheetContent wewnątrz)
  - ❌ Złożona logika responsive (3 różne layouty)
  - ❌ Duplikacja JSX między mobile/tablet/desktop

#### `src/components/product-card.tsx`
- **Odpowiedzialność**: Prezentacja pojedynczego produktu
- **Dobrze**: Wydzielony, reużywalny komponent
- **Uwaga**: Integracja z `useCart` hook

#### `src/components/restaurant-status.tsx` vs `src/hooks/use-restaurant-status.ts`
- **Problem**: **DUPLIKACJA LOGIKI**
  - `RestaurantStatus` - komponent z logiką
  - `useRestaurantStatus` - hook z tą samą logiką
- **Konsekwencje**: Dwa miejsca do utrzymania, ryzyko rozbieżności

### 2.3 Warstwa Routing

#### `src/app/zamowienie/[category]/page.tsx`
- **Odpowiedzialność**: Dynamiczna strona kategorii produktów
- **PROBLEM KRYTYCZNY**: 
  - ❌ **Hardcoded dane produktów** (linie 11-264)
  - ❌ **Duplikacja danych** z `menu-data.ts`
  - ❌ **Niespójność**: Obrazy zdefiniowane tutaj, ale `menu-data.ts` ich nie ma
  - ❌ **Single Source of Truth violation**

#### `src/app/menu/[category]/page.tsx` (kebab, tortilla, box, etc.)
- **Status**: Prawdopodobnie **DEPRECATED** (stare ścieżki)
- **Problemy**: 
  - ❌ Równoległe źródło danych
  - ❌ Ryzyko konfliktu z nowym systemem `/zamowienie/[category]`

---

## 3. PRZEPŁYW DANYCH I ZALEŻNOŚCI

### 3.1 Global State Flow

```
RootLayout
├── AuthProvider ────────────────> localStorage: "user"
│   └── CartProvider ────────────> useState: CartItem[]
│       └── Pages/Components
│           ├── useAuth() ────────> AuthContext
│           └── useCart() ────────> CartContext
```

### 3.2 Przepływ Danych Produktów

```
menu-data.ts (kategorie, podstawowe info)
    │
    ├──> menu/page.tsx (lista kategorii)
    ├──> zamowienie/page.tsx (karty kategorii)
    └──> footer.tsx (linki menu)
    
[category]/page.tsx (HARDCODED produkty z obrazami)
    │
    └──> ProductCard ───> useCart() ───> CartContext
```

### 3.3 Problemy Przepływu

1. **Brak Single Source of Truth**
   - Dane produktów w 3+ miejscach
   - Obrazy w innym miejscu niż dane bazowe

2. **Brak Warstwy API/Service**
   - Wszystko hardcoded
   - Brak abstrakcji danych

3. **Tight Coupling**
   - Komponenty bezpośrednio importują dane
   - Brak dependency injection

---

## 4. MIEJSCA O NAJWIĘKSZEJ ZŁOŻONOŚCI

### 4.1 `src/components/navigation.tsx` (400+ linii)

**Cyklomatyczna złożoność**: Bardzo wysoka

**Problemy**:
- 3 różne layouty (mobile/tablet/desktop) w jednym komponencie
- Zagnieżdżony `AuthSheetContent` (powinien być osobny plik)
- Wiele warunków renderowania
- Mix logiki biznesowej i prezentacji

**Rekomendacja**: Podzielić na:
- `Navigation.tsx` (container)
- `MobileNavigation.tsx`
- `DesktopNavigation.tsx`
- `AuthSheetContent.tsx` (osobny plik)

### 4.2 `src/app/zamowienie/[category]/page.tsx` (325 linii)

**Złożoność**: Średnia-Wysoka

**Problemy**:
- 250+ linii hardcoded danych produktów
- Duplikacja logiki z `menu-data.ts`
- Mapowanie kategorii → produkty w runtime
- Brak error handling dla nieistniejących kategorii

### 4.3 `src/hooks/use-restaurant-status.ts`

**Złożoność**: Średnia

**Problemy**:
- Hardcoded godziny otwarcia (11-22, 12-23)
- Złożona logika dat/czasu bez biblioteki (date-fns w package.json ale nieużywana!)
- Brak konfiguracji (tylko kod)
- Interval cleanup - dobrze zaimplementowane ✅

### 4.4 Logika Koszyka (`cart-context.tsx`)

**Złożoność**: Niska (dobrze zaprojektowana ✅)

**Uwaga**: Prosta, ale brak persystencji

---

## 5. CODE SMELLS I PROBLEMY UTRZYMANIOWE

### 5.1 DRY Violations (Don't Repeat Yourself)

#### 🔴 KRYTYCZNE: Duplikacja Danych Produktów
```typescript
// menu-data.ts - definicje produktów (bez obrazów)
{ id: "kebab-1", name: "Kebab w bułce", price: 18, ... }

// [category]/page.tsx - te same produkty (z obrazami)
const kebabProducts = [
  { id: "kebab-1", name: "Kebab w bułce", price: 18, image: "...", ... }
]
```

**Konsekwencje**:
- Zmiana ceny wymaga aktualizacji w 2+ miejscach
- Ryzyko niespójności danych
- Trudne utrzymanie

**Rekomendacja**: 
- Rozszerzyć `menu-data.ts` o obrazy
- Użyć jako Single Source of Truth
- Importować do wszystkich miejsc

#### 🟡 ŚREDNIE: Duplikacja Logiki Statusu Restauracji
- `RestaurantStatus` (komponent)
- `useRestaurantStatus` (hook)
- Ta sama logika w dwóch miejscach

### 5.2 Magic Numbers & Hardcoded Values

#### 🔴 Godziny Otwarcia
```typescript
// use-restaurant-status.ts
if (hour >= 11 && hour < 22) { // Hardcoded!
```

**Rekomendacja**: Przenieść do konfiguracji:
```typescript
// config/restaurant.ts
export const OPENING_HOURS = {
  weekdays: { open: 11, close: 22 },
  weekend: { open: 12, close: 23 }
}
```

#### 🟡 Koszt Dostawy
```typescript
// koszyk/page.tsx
const delivery = orderType === "dostawa" ? 5 : 0 // Hardcoded!
```

#### 🟡 ID Użytkownika
```typescript
// auth-context.tsx
id: "1", // Hardcoded demo ID
id: Date.now().toString(), // Może powodować kolizje
```

### 5.3 Missing Error Handling

#### 🔴 Brak Obsługi Błędów
- `auth-context.tsx`: Brak try-catch dla localStorage (może być disabled)
- `[category]/page.tsx`: Brak sprawdzenia czy kategoria istnieje
- `cart-context.tsx`: Brak walidacji danych wejściowych

**Przykład ryzyka**:
```typescript
// auth-context.tsx:26
const storedUser = localStorage.getItem("user") // Może rzucać SecurityError
if (storedUser) {
  setUser(JSON.parse(storedUser)) // Może rzucać SyntaxError
}
```

### 5.4 Type Safety Issues

#### 🟡 Słabe Typy
```typescript
// menu-data.ts
export interface MenuItem {
  // ... brak pola 'image' w typie!
}

// Ale używane z image w innych miejscach
```

#### 🟡 Type Assertions
```typescript
// [category]/page.tsx:256
const allProducts: Record<string, typeof kebabProducts> = {
  // Typowanie jest zbyt restrykcyjne - wszystkie kategorie muszą mieć ten sam typ
}
```

### 5.5 Performance Issues

#### 🟡 Brak Memoization
- `getTotalItems()` obliczane przy każdym renderze (chociaż proste)
- `useRestaurantStatus` tworzy interval w każdym użyciu (powinien być singleton?)

#### 🟡 Nieużywane Imports
- `date-fns` w package.json, ale nieużywany
- Wiele Radix UI packages zainstalowanych, ale nieużywanych

### 5.6 Architecture Smells

#### 🔴 Mixed Concerns
- `Navigation.tsx`: Nawigacja + Auth UI + Cart UI
- `layout.tsx`: Providers + Layout (OK, ale można lepiej)

#### 🟡 Feature Envy
- Komponenty strony bezpośrednio manipulują danymi zamiast przez serwis

#### 🟡 Dead Code
- Stare strony `/menu/kebab`, `/menu/tortilla` - prawdopodobnie nieużywane
- `isMenuActive` w Navigation - zdefiniowane ale nieużywane

### 5.7 Security Concerns

#### 🔴 localStorage bez Sanitization
```typescript
JSON.parse(storedUser) // Bez walidacji struktury!
```

#### 🔴 Demo Authentication
- Brak walidacji hasła
- Login akceptuje dowolne dane
- Brak CSRF protection (oczywiście, to demo)

### 5.8 Maintainability Issues

#### 🔴 Wielkość Plików
- `navigation.tsx`: 400+ linii (powinno być <200)
- `[category]/page.tsx`: 325 linii (dużo danych hardcoded)

#### 🟡 Brak Testów
- Brak plików testowych
- Brak setupu testowego (Jest/Vitest)

#### 🟡 Brak Dokumentacji
- Brak JSDoc comments
- Brak README z architekturą

---

## 6. REKOMENDACJE PRIORYTETOWE

### 🔴 PRIORYTET WYSOKI (Krytyczne)

1. **Usunąć duplikację danych produktów**
   - Rozszerzyć `menu-data.ts` o obrazy
   - Usunąć hardcoded produkty z `[category]/page.tsx`
   - Użyć `menu-data.ts` jako Single Source of Truth

2. **Dodać persystencję koszyka**
   - localStorage/sessionStorage dla koszyka
   - Sync między kartami (BroadcastChannel API?)

3. **Error Handling**
   - Try-catch dla localStorage
   - Walidacja danych wejściowych
   - Error boundaries dla komponentów

4. **Podzielić `navigation.tsx`**
   - Wydzielić `AuthSheetContent`
   - Podzielić na Mobile/Desktop
   - Redukcja z 400 do ~100 linii per plik

### 🟡 PRIORYTET ŚREDNI

5. **Konfiguracja zamiast hardcode**
   - Godziny otwarcia → config file
   - Koszty dostawy → config file
   - Feature flags

6. **Usunąć dead code**
   - Stare strony `/menu/[category]` lub użyć ich
   - Nieużywane imports

7. **Type Safety**
   - Rozszerzyć interfejsy o brakujące pola
   - Usunąć type assertions

8. **Optimization**
   - useMemo dla obliczeń
   - useCallback dla handlers
   - Lazy loading obrazów

### 🟢 PRIORYTET NISKI (Długoterminowe)

9. **Testy**
   - Unit tests dla contexts
   - Integration tests dla flows
   - E2E dla critical paths

10. **Dokumentacja**
    - JSDoc dla public APIs
    - README z architekturą
    - Decision records (ADR)

11. **Refactoring do Services Layer**
    - `ProductService` dla danych produktów
    - `CartService` dla logiki koszyka
    - `AuthService` dla autentykacji

---

## 7. MERTYTY PROJEKTU ✅

### Co Działa Dobrze:

1. **Next.js App Router** - nowoczesne podejście, dobrze wykorzystane
2. **TypeScript strict mode** - dobra type safety foundation
3. **Context API** - odpowiedni wybór dla rozmiaru projektu
4. **Komponentowa architektura** - dobre rozdzielenie UI
5. **Tailwind CSS** - spójny styling system
6. **Custom hooks** - dobre użycie wzorca (chociaż duplikacja)

---

## 8. METRYKI PROJEKTU

- **Liczba plików**: ~30 plików źródłowych
- **Największy plik**: `navigation.tsx` (~400 linii)
- **Największa złożoność**: Navigation component
- **Duplikacja danych**: ~70% danych produktów zduplikowanych
- **Code coverage**: 0% (brak testów)
- **Dependencies**: 60+ packages (wiele nieużywanych)

---

## PODSUMOWANIE

Projekt ma **solidną podstawę** (Next.js, TypeScript, dobry stack), ale cierpi na typowe problemy szybkiego developmentu:
- Duplikacja danych (krytyczne)
- Brak persystencji koszyka
- Zbyt duże komponenty
- Brak error handling

**Ogólna ocena**: 6.5/10
- ✅ Architektura: 7/10 (dobra struktura, ale mixed concerns)
- ✅ Code Quality: 6/10 (duplikacja, brak testów)
- ✅ Maintainability: 6/10 (duże pliki, hardcode)
- ✅ Scalability: 5/10 (brak abstrakcji, tight coupling)

**Rekomendacja**: Refaktoryzacja przed dodaniem nowych funkcji - skupić się na eliminacji duplikacji i podziale odpowiedzialności.
