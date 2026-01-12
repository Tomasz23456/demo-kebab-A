"use client"

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => void
  register: (name: string, email: string, password: string) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        const parsed = JSON.parse(storedUser)
        // Basic validation
        if (parsed && typeof parsed === "object" && parsed.email && parsed.name) {
          setUser(parsed)
        }
      }
    } catch (error) {
      console.warn("Failed to load user from localStorage", error)
    }
  }, [])

  const login = (email: string, password: string) => {
    // Demo login - in real app, this would make an API call
    const demoUser: User = {
      id: "1",
      name: email.split("@")[0], // Use email prefix as name for demo
      email: email,
    }
    setUser(demoUser)
    try {
      localStorage.setItem("user", JSON.stringify(demoUser))
    } catch (error) {
      console.warn("Failed to save user to localStorage", error)
    }
  }

  const register = (name: string, email: string, password: string) => {
    // Demo register - in real app, this would make an API call
    const newUser: User = {
      id: Date.now().toString(),
      name: name,
      email: email,
    }
    setUser(newUser)
    try {
      localStorage.setItem("user", JSON.stringify(newUser))
    } catch (error) {
      console.warn("Failed to save user to localStorage", error)
    }
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem("user")
    } catch (error) {
      console.warn("Failed to remove user from localStorage", error)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
