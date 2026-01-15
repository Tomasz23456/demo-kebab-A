// Plik: src/components/auth-sheet-content.tsx

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { User, LogIn, UserPlus } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export function AuthSheetContent({ onClose }: { onClose: () => void }) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const { login, register } = useAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLogin) {
      login(email, password)
    } else {
      if (password === confirmPassword) {
        register(name, email, password)
      }
    }
    onClose()
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-2">
        {isLogin ? "Zaloguj się" : "Załóż konto"}
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        {isLogin
          ? "Zaloguj się, aby cieszyć się programem lojalnościowym"
          : "Dołącz do nas i ciesz się wyjątkowymi korzyściami"}
      </p>

      <div className="flex gap-2 mb-6">
        <Button
          variant={isLogin ? "default" : "outline"}
          className={`flex-1 ${isLogin ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
          onClick={() => setIsLogin(true)}
        >
          <LogIn className="h-4 w-4 mr-2" />
          Logowanie
        </Button>
        <Button
          variant={!isLogin ? "default" : "outline"}
          className={`flex-1 ${!isLogin ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
          onClick={() => setIsLogin(false)}
        >
          <UserPlus className="h-4 w-4 mr-2" />
          Rejestracja
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="space-y-2">
            <label htmlFor="auth-name" className="text-sm font-medium flex items-center gap-2">
              <User className="h-4 w-4" />
              Imię i nazwisko
            </label>
            <input
              type="text"
              id="auth-name"
              required={!isLogin}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="Jan Kowalski"
            />
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="auth-email" className="text-sm font-medium flex items-center gap-2">
            Email
          </label>
          <input
            type="email"
            id="auth-email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="twoj@email.pl"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="auth-password" className="text-sm font-medium flex items-center gap-2">
            Hasło
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="auth-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 pr-10 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        {!isLogin && (
          <div className="space-y-2">
            <label htmlFor="auth-confirm-password" className="text-sm font-medium">
              Potwierdź hasło
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="auth-confirm-password"
                required={!isLogin}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2 pr-10 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        >
          {isLogin ? "Zaloguj się" : "Załóż konto"}
        </Button>
      </form>

      <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-md">
        <h3 className="font-semibold mb-2 text-sm">Korzyści z konta:</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Program lojalnościowy - co 5. pizza gratis!</li>
          <li>• Ekskluzywne promocje i zniżki</li>
          <li>• Szybsze zamówienia</li>
        </ul>
      </div>
    </div>
  )
}