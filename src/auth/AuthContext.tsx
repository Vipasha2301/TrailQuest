import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Family } from '../types'
import { addKid, createFamily, getFamily } from '../lib/repo'

interface AuthContextValue {
  family: Family | null
  createFamily: (parentName: string) => void
  addKid: (name: string, age: number) => void
  refresh: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [family, setFamily] = useState<Family | null>(() => getFamily())

  const refresh = () => setFamily(getFamily())

  const value: AuthContextValue = {
    family,
    createFamily: (parentName) => setFamily(createFamily(parentName)),
    addKid: (name, age) => setFamily(addKid(name, age)),
    refresh,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
