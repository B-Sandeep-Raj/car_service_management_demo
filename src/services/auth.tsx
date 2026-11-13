import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Role, User } from '../types'
import { demoCredentials } from '../data/demo'

interface AuthValue { user: User | null; login: (email: string, role: Role, remember: boolean) => boolean; logout: () => void }
const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try { return JSON.parse(localStorage.getItem('autocare:session') || sessionStorage.getItem('autocare:session') || 'null') as User | null } catch { return null }
  })
  const value = useMemo<AuthValue>(() => ({
    user,
    login(email, role, remember) {
      const account = demoCredentials[role]
      if (email.toLowerCase() !== account.email) return false
      const next = { name: account.name, email: account.email, role }
      localStorage.removeItem('autocare:session'); sessionStorage.removeItem('autocare:session')
      ;(remember ? localStorage : sessionStorage).setItem('autocare:session', JSON.stringify(next)); setUser(next); return true
    },
    logout() { localStorage.removeItem('autocare:session'); sessionStorage.removeItem('autocare:session'); setUser(null) },
  }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('AuthProvider is missing'); return value }
