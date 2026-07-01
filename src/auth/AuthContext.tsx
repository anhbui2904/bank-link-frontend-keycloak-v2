import { createContext } from 'react'
import type { KeycloakProfile } from 'keycloak-js'

export interface AuthContextValue {
  isAuthenticated: boolean
  isLoading: boolean
  login: () => void
  logout: () => void
  token: string | undefined
  userProfile: KeycloakProfile | null
  userDisplayName: string
}

export const AuthContext = createContext<AuthContextValue | null>(null)
