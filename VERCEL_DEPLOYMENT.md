# 🚀 Instrukcja Deployment na Vercel - Kebab House

## ✅ CO ZOSTAŁO ZMIENIONE

### 1. Konfiguracja Next.js
- ❌ **USUNIĘTO**: `next.config.ts` (TypeScript config file)
- ✅ **DODANO**: `next.config.js` (JavaScript config file - standard dla Vercel)
- ❌ **USUNIĘTO**: `reactCompiler: true` (eksperymentalna funkcja, która może powodować problemy)

### Dlaczego te zmiany?
- Vercel preferuje `next.config.js` (lub `.mjs`) zamiast `.ts`
- Usunięcie `reactCompiler` - eksperymentalna funkcja, która może powodować problemy deploymentu
- Projekt nadal działa identycznie, tylko config jest bardziej kompatybilny

---

## 📋 KROK PO KROKU - Deployment

### KROK 1: Sprawdzenie czy wszystko działa lokalnie

#### A. Sprawdź czy build działa:
```bash
npm run build
```

**Co powinieneś zobaczyć:**
```
✓ Compiled successfully
✓ Generating static pages
Route (app)
┌ ○ /
├ ○ /kontakt
...
```

**Jeśli widzisz błędy:**
- Przeczytaj komunikat błędu
- Sprawdź czy wszystkie zależności są zainstalowane: `npm install`

#### B. Uruchom serwer deweloperski:
```bash
npm run dev
```

**Otwórz w przeglądarce:** `http://localhost:3000`

**Sprawdź:**
- ✅ Strona główna się ładuje
- ✅ Menu działa
- ✅ Koszyk działa
- ✅ Nie ma błędów w konsoli (F12)

**Aby zatrzymać serwer:** Naciśnij `Ctrl+C` w terminalu

---

### KROK 2: Przygotowanie do GitHub

#### A. Sprawdź czy masz Git zainstalowany:
```bash
git --version
```

Jeśli nie masz Git: Pobierz z https://git-scm.com/

#### B. Zainicjuj repozytorium Git (jeśli jeszcze nie masz):

**UWAGA:** Jeśli już masz `.git` folder, pomiń ten krok.

```bash
# Sprawdź czy masz już git
git status
```

Jeśli zobaczysz błąd "not a git repository", wykonaj:
```bash
git init
```

#### C. Sprawdź plik `.gitignore`:

Plik `.gitignore` powinien zawierać:
```
node_modules/
.next/
.env*.local
*.log
.DS_Store
```

**Jeśli nie ma pliku `.gitignore`:**
```bash
# Utwórz plik .gitignore (na Windows możesz użyć Notatnika)
# Skopiuj powyższą zawartość
```

#### D. Dodaj pliki do Git:

```bash
# Sprawdź status
git status

# Dodaj wszystkie pliki (oprócz tych w .gitignore)
git add .

# Utwórz pierwszy commit
git commit -m "Initial commit - Kebab House website"
```

---

### KROK 3: Upload do GitHub

#### A. Utwórz repozytorium na GitHub:

1. Idź na: https://github.com/new
2. **Repository name:** `projekt-kebab` (lub dowolna nazwa)
3. **Opis (opcjonalne):** "Kebab House - Next.js E-commerce Website"
4. **Public** lub **Private** (wybierz co chcesz)
5. **NIE zaznaczaj** "Initialize with README" (już masz pliki)
6. Kliknij **"Create repository"**

#### B. Połącz lokalne repo z GitHubem:

GitHub pokaże Ci instrukcje. Zazwyczaj wyglądają tak:

```bash
# Dodaj remote (ZASTĄP 'twoja-nazwa-użytkownika' swoim username)
git remote add origin https://github.com/twoja-nazwa-użytkownika/projekt-kebab.git

# Zmień nazwę głównej gałęzi na 'main' (jeśli nie jest)
git branch -M main

# Wyślij kod na GitHub
git push -u origin main
```

**Uwaga:** GitHub może poprosić Cię o:
- **Username** - Twój username z GitHub
- **Password** - **NIE używaj hasła!** Użyj **Personal Access Token**

#### C. Jak utworzyć Personal Access Token:

1. Idź na: https://github.com/settings/tokens
2. Kliknij **"Generate new token (classic)"**
3. **Note:** "Vercel Deployment"
4. **Expiration:** Wybierz np. "90 days"
5. **Scopes:** Zaznacz `repo` (pełny dostęp)
6. Kliknij **"Generate token"**
7. **SKOPIUJ TOKEN** (pokaże się tylko raz!)
8. Użyj tego tokenu jako hasła podczas `git push`

---

### KROK 4: Deployment na Vercel

#### A. Zaloguj się na Vercel:

1. Idź na: https://vercel.com
2. Kliknij **"Sign Up"** (lub **"Log In"** jeśli masz konto)
3. **"Continue with GitHub"** - zaloguj się przez GitHub

#### B. Dodaj nowy projekt:

1. W dashboard Vercel kliknij **"Add New..."** → **"Project"**
2. Znajdź repozytorium `projekt-kebab` (lub nazwę którą użyłeś)
3. Kliknij **"Import"**

#### C. Konfiguracja projektu:

Vercel automatycznie wykryje Next.js! Powinieneś zobaczyć:

**Framework Preset:** Next.js (auto-detected) ✅

**Root Directory:** `./` (lub zostaw puste)

**Build Command:** `npm run build` ✅ (automatycznie)

**Output Directory:** `.next` ✅ (automatycznie)

**Install Command:** `npm install` ✅ (automatycznie)

**⚠️ WAŻNE - Sprawdź te ustawienia:**
- ✅ **Node.js Version:** 18.x lub 20.x (Vercel użyje automatycznie)
- ✅ **Build Command:** `npm run build`
- ✅ **Output Directory:** `.next` (lub zostaw puste dla Next.js)

#### D. Environment Variables (opcjonalne):

Na razie nie potrzebujesz - projekt nie używa zmiennych środowiskowych.

#### E. Wdróż projekt:

1. Kliknij **"Deploy"**
2. Poczekaj 2-3 minuty
3. Vercel zbuduje i wdroży projekt

**Podczas deploymentu zobaczysz:**
```
✓ Installing dependencies
✓ Building application
✓ Deploying to production
```

---

### KROK 5: Sprawdzenie deploymentu

#### A. Po zakończeniu deploymentu:

1. Vercel pokaże Ci **URL** projektu (np. `projekt-kebab.vercel.app`)
2. Kliknij w link lub przycisk **"Visit"**
3. Sprawdź czy strona działa!

#### B. Co sprawdzić:

- ✅ Strona główna się ładuje
- ✅ Menu działa
- ✅ Produkty się wyświetlają
- ✅ Koszyk działa
- ✅ Logowanie/rejestracja działa
- ✅ Nie ma błędów w konsoli (F12)

---

## 🔧 ROZWIĄZYWANIE PROBLEMÓW

### Problem 1: "Build Failed" na Vercel

**Sprawdź:**
1. Czy `npm run build` działa lokalnie?
2. Czy wszystkie zależności są w `package.json`?
3. Sprawdź logi build na Vercel (kliknij w "View Function Logs")

**Rozwiązanie:**
```bash
# Lokalnie sprawdź build
npm run build

# Jeśli są błędy - napraw je
# Potem ponownie:
git add .
git commit -m "Fix build errors"
git push
```

### Problem 2: "Module not found"

**Rozwiązanie:**
```bash
# Upewnij się że wszystkie dependencies są w package.json
npm install

# Sprawdź czy nie ma błędów
npm run build
```

### Problem 3: Strona nie działa po deployment

**Sprawdź:**
1. Czy build zakończył się sukcesem na Vercel?
2. Sprawdź logi deployment (kliknij w deployment → "View Function Logs")
3. Sprawdź czy strona główna (`/`) istnieje (powinna być w `src/app/page.tsx`)

### Problem 4: Obrazy się nie ładują

**Sprawdź:**
- Obrazy powinny być w `/public/images/`
- Ścieżki w kodzie powinny być `/images/nazwa-pliku.jpg` (zaczyna się od `/`)
- Na Vercel obrazy z `/public/` są automatycznie dostępne

---

## 📝 PODSUMOWANIE - CO ZOSTAŁO ZMIENIONE

### ✅ Zmiany wykonane:

1. **next.config.ts → next.config.js**
   - Zmieniono na JavaScript (bardziej kompatybilny z Vercel)
   - Usunięto `reactCompiler: true` (eksperymentalna funkcja)

### ✅ Weryfikacja:

- ✅ `npm run build` - działa poprawnie
- ✅ Struktura folderów - poprawna (Next.js App Router)
- ✅ package.json - poprawny
- ✅ Routing - działa
- ✅ Wszystkie strony się kompilują

### ✅ Gotowe do deploymentu:

- ✅ Projekt kompiluje się bez błędów
- ✅ Konfiguracja zgodna z Vercel
- ✅ Struktura folderów poprawna
- ✅ Wszystkie zależności w package.json

---

## 🎯 NASTĘPNE KROKI

Po deployment na Vercel:

1. ✅ Sprawdź czy wszystko działa
2. ✅ Dostosuj domenę (opcjonalnie) - Vercel daje darmową domenę
3. ✅ Ustaw automatyczne deploymenty z GitHub (Vercel robi to automatycznie)
4. ✅ Każdy push do `main` automatycznie wdroży nową wersję

---

## 📞 POMOC

Jeśli masz problemy:

1. **Sprawdź logi na Vercel** - są bardzo szczegółowe
2. **Sprawdź czy build działa lokalnie** - jeśli nie, nie zadziała na Vercel
3. **GitHub Issues** - sprawdź czy nie ma podobnych problemów
4. **Vercel Documentation** - https://vercel.com/docs

---

**Powodzenia z deploymentem! 🚀**
