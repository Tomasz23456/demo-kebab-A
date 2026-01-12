"use client"

import { useEffect, useState } from "react"
import { RESTAURANT_CONFIG } from "@/config/restaurant"

interface RestaurantStatus {
  isOpen: boolean
  nextOpening?: string
}

export function useRestaurantStatus(): RestaurantStatus {
  const [status, setStatus] = useState<RestaurantStatus>({ isOpen: false })

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date()
      const day = now.getDay() // 0 = Niedziela, 1 = Poniedziałek, ..., 6 = Sobota
      const hour = now.getHours()

      let isOpen = false
      let nextOpening: string | undefined

      // Pn-Pt: 11:00 - 22:00
      // Sb-Nd: 12:00 - 23:00
      if (day >= 1 && day <= 5) {
        // Poniedziałek - Piątek
        const { open, close } = RESTAURANT_CONFIG.openingHours.weekdays
        if (hour >= open && hour < close) {
          isOpen = true
        } else {
          if (hour < open) {
            nextOpening = `dzisiaj od ${open}:00`
          } else {
            const tomorrow = new Date(now)
            tomorrow.setDate(tomorrow.getDate() + 1)
            if (tomorrow.getDay() === 0 || tomorrow.getDay() === 6) {
              nextOpening = `jutro od ${RESTAURANT_CONFIG.openingHours.weekend.open}:00`
            } else {
              nextOpening = `jutro od ${open}:00`
            }
          }
        }
      } else {
        // Sobota lub Niedziela
        const { open, close } = RESTAURANT_CONFIG.openingHours.weekend
        if (hour >= open && hour < close) {
          isOpen = true
        } else {
          if (hour < open) {
            nextOpening = `dzisiaj od ${open}:00`
          } else {
            nextOpening = `jutro od ${RESTAURANT_CONFIG.openingHours.weekdays.open}:00`
          }
        }
      }

      setStatus({ isOpen, nextOpening })
    }

    checkStatus()
    const interval = setInterval(checkStatus, 60000) // Aktualizuj co minutę

    return () => clearInterval(interval)
  }, [])

  return status
}
