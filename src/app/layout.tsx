// Plik: src/app/layout.tsx

import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/contexts/cart-context"
import { AuthProvider } from "@/contexts/auth-context"
import { Footer } from "@/components/footer"
import { FloatingCartButton } from "@/components/floating-cart-button"
import "./globals.css"
import { RESTAURANT_CONFIG } from "@/config/restaurant" // Dodaj import

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: `${RESTAURANT_CONFIG.name} - Pizza Amerykańska Online`, // Zmieniony tytuł
  description: `Najlepsza pizzeria amerykańska w Polsce. Zamów swoją ulubioną pizzę online z ${RESTAURANT_CONFIG.name}.`, // Zmieniony opis
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen bg-background flex flex-col">
              {children}
              <Footer />
              <FloatingCartButton />
            </div>
          </CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}