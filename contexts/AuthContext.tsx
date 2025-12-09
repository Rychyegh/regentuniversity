'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'

interface User {
  type: 'student' | 'lecturer'
  username: string
  name: string
  isAuthenticated: boolean
}

interface AuthContextType {
  user: User | null
  login: (userData: User) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check for existing session
    const session = localStorage.getItem('userSession')
    if (session) {
      try {
        const userData = JSON.parse(session)
        setUser(userData)
      } catch (error) {
        localStorage.removeItem('userSession')
      }
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    // Protect routes based on authentication
    if (!isLoading) {
      const session = localStorage.getItem('userSession')
      const isLoginPage = pathname === '/login'
      const isHomePage = pathname === '/'
      
      // Allow access to login and home pages without authentication
      if (isLoginPage || isHomePage) {
        return
      }

      // Check if route requires authentication
      const requiresAuth = pathname.startsWith('/student') || pathname.startsWith('/lecturer')
      
      if (requiresAuth && !session) {
        router.push('/login')
        return
      }

      if (session) {
        try {
          const userData = JSON.parse(session)
          
          // Check if user type matches the route
          if (pathname.startsWith('/student') && userData.type !== 'student') {
            router.push(`/${userData.type}/dashboard`)
            return
          }
          
          if (pathname.startsWith('/lecturer') && userData.type !== 'lecturer') {
            router.push(`/${userData.type}/dashboard`)
            return
          }
        } catch (error) {
          localStorage.removeItem('userSession')
          router.push('/login')
        }
      }
    }
  }, [pathname, isLoading, router])

  const login = (userData: User) => {
    setUser(userData)
    localStorage.setItem('userSession', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('userSession')
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

