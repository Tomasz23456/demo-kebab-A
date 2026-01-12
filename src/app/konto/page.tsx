"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { User, Mail, Lock, Eye, EyeOff, LogIn, UserPlus } from "lucide-react"

export default function KontoPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <>
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
              {isLogin ? "Zaloguj się" : "Załóż konto"}
            </h1>
            <p className="text-muted-foreground text-pretty">
              {isLogin
                ? "Zaloguj się, aby cieszyć się programem lojalnościowym i szybszymi zamówieniami"
                : "Dołącz do nas i ciesz się wyjątkowymi korzyściami"}
            </p>
          </div>

          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex gap-2">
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
            </CardHeader>
            <CardContent className="space-y-6">
              <form className="space-y-4">
                {!isLogin && (
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Imię i nazwisko
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                    placeholder="twoj@email.pl"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Hasło
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      className="w-full px-4 py-2 pr-10 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-medium flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Potwierdź hasło
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        className="w-full px-4 py-2 pr-10 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {isLogin && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-border" />
                      <span className="text-muted-foreground">Zapamiętaj mnie</span>
                    </label>
                    <Link href="#" className="text-accent hover:underline">
                      Zapomniałeś hasła?
                    </Link>
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLogin ? "Zaloguj się" : "Załóż konto"}
                </Button>
              </form>

              <Separator />

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  {isLogin ? "Nie masz konta?" : "Masz już konto?"}{" "}
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-accent hover:underline font-medium"
                  >
                    {isLogin ? "Zarejestruj się" : "Zaloguj się"}
                  </button>
                </p>
              </div>

              <div className="bg-accent/10 border border-accent/20 rounded-md p-4">
                <h3 className="font-semibold mb-2 text-sm">Korzyści z konta:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Program lojalnościowy - 5-ty kebab gratis</li>
                  <li>• Ekskluzywne promocje i zniżki</li>
                  <li>• Szybsze zamówienia</li>
                  <li>• Historia zamówień</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
