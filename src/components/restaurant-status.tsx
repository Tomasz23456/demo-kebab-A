"use client"

import { useEffect, useState } from "react"
import { Circle } from "lucide-react"

interface StatusInfo {
  status: "open" | "closing" | "closed"
  message: string
  color: string
  closingTime?: string
  nextOpening?: string
}

export function RestaurantStatus() {
  const [statusInfo, setStatusInfo] = useState<StatusInfo>({
    status: "closed",
    message: "Zamknięte teraz",
    color: "bg-red-500",
  })

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date()
      const day = now.getDay() // 0 = Niedziela, 1 = Poniedziałek, ..., 6 = Sobota
      const hour = now.getHours()
      const minute = now.getMinutes()

      let isOpen = false
      let closingTime: Date | null = null

      // Pn-Pt: 11:00 - 22:00
      // Sb-Nd: 12:00 - 23:00
      if (day >= 1 && day <= 5) {
        // Poniedziałek - Piątek
        if (hour >= 11 && hour < 22) {
          isOpen = true
          closingTime = new Date(now)
          closingTime.setHours(22, 0, 0, 0)
        }
      } else if (day === 0 || day === 6) {
        // Sobota lub Niedziela
        if (hour >= 12 && hour < 23) {
          isOpen = true
          closingTime = new Date(now)
          closingTime.setHours(23, 0, 0, 0)
        }
      }

      if (isOpen && closingTime) {
        const diff = closingTime.getTime() - now.getTime()
        const hoursUntilClose = Math.floor(diff / (1000 * 60 * 60))
        const minutesUntilClose = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

        // Jeśli do zamknięcia mniej niż 1 godzina, pokaż "Zamykamy za..."
        if (hoursUntilClose === 0 && minutesUntilClose <= 60) {
          setStatusInfo({
            status: "closing",
            message: `Zamykamy za ${minutesUntilClose} min`,
            color: "text-orange-500",
            closingTime: `${closingTime.getHours().toString().padStart(2, "0")}:${closingTime.getMinutes().toString().padStart(2, "0")}`,
          })
        } else {
          setStatusInfo({
            status: "open",
            message: "Otwarte teraz",
            color: "text-green-500",
            closingTime: `${closingTime.getHours().toString().padStart(2, "0")}:${closingTime.getMinutes().toString().padStart(2, "0")}`,
          })
        }
      } else {
        // Oblicz najbliższe otwarcie
        let nextOpeningDate = new Date(now)
        let openingHour = 11
        let openingText = ""

        // Jeśli dzisiaj przed godziną otwarcia, otwarcie dzisiaj
        // Pn-Pt: 11:00, Sb-Nd: 12:00
        if (day >= 1 && day <= 5) {
          // Poniedziałek - Piątek
          if (hour < 11) {
            nextOpeningDate.setHours(11, 0, 0, 0)
            openingText = "dzisiaj od 11:00"
          } else {
            // Jutro (następny dzień)
            nextOpeningDate.setDate(nextOpeningDate.getDate() + 1)
            nextOpeningDate.setHours(11, 0, 0, 0)
            if (nextOpeningDate.getDay() === 0 || nextOpeningDate.getDay() === 6) {
              nextOpeningDate.setHours(12, 0, 0, 0)
              openingText = "jutro od 12:00"
            } else {
              openingText = "jutro od 11:00"
            }
          }
        } else {
          // Sobota lub Niedziela
          if (hour < 12) {
            nextOpeningDate.setHours(12, 0, 0, 0)
            openingText = "dzisiaj od 12:00"
          } else {
            // Jutro (następny dzień - będzie Poniedziałek)
            nextOpeningDate.setDate(nextOpeningDate.getDate() + 1)
            nextOpeningDate.setHours(11, 0, 0, 0)
            openingText = "jutro od 11:00"
          }
        }

        setStatusInfo({
          status: "closed",
          message: "Zamknięte teraz",
          color: "text-red-500",
          nextOpening: openingText,
        })
      }
    }

    updateStatus()
    const interval = setInterval(updateStatus, 60000) // Aktualizuj co minutę

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center gap-1 text-sm">
      <div className="flex items-center gap-2">
        <Circle className={`h-3 w-3 ${statusInfo.color} rounded-full`} fill="currentColor" />
        <span className="font-medium">{statusInfo.message}</span>
        {statusInfo.status === "open" && statusInfo.closingTime && (
          <span className="text-muted-foreground">(do {statusInfo.closingTime})</span>
        )}
      </div>
      {statusInfo.status === "closed" && statusInfo.nextOpening && (
        <span className="text-xs text-muted-foreground">Otwarcie {statusInfo.nextOpening}</span>
      )}
    </div>
  )
}
