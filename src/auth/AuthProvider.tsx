import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { KeycloakProfile } from 'keycloak-js'
import { AuthContext, type AuthContextValue } from './AuthContext'
import { keycloak } from './keycloak'

interface AuthProviderProps {
  children: ReactNode
}

function getDisplayName(profile: KeycloakProfile | null): string {
  if (!profile) return 'Người dùng'
  if (profile.firstName || profile.lastName) {
    return [profile.firstName, profile.lastName].filter(Boolean).join(' ')
  }
  return profile.username ?? profile.email ?? 'Người dùng'
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [userProfile, setUserProfile] = useState<KeycloakProfile | null>(null)

  useEffect(() => {
    let cancelled = false

    keycloak.onAuthSuccess = () => {
      if (!cancelled) setIsAuthenticated(true)
    }

    keycloak.onAuthLogout = () => {
      if (!cancelled) {
        setIsAuthenticated(false)
        setUserProfile(null)
      }
    }

    keycloak.onTokenExpired = () => {
      keycloak.updateToken(30).catch(() => {
        keycloak.login()
      })
    }

    keycloak
      .init({
        onLoad: 'login-required',
        pkceMethod: 'S256',
        checkLoginIframe: false,
        flow: 'standard',
      })
      .then(async (authenticated) => {
        if (cancelled) return

        setIsAuthenticated(authenticated)
        if (authenticated) {
          const profile = await keycloak.loadUserProfile()
          if (!cancelled) setUserProfile(profile)
        }
      })
      .catch(() => {
        if (!cancelled) setIsAuthenticated(false)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      isLoading,
      login: () => {
        void keycloak.login()
      },
      logout: () => {
        void keycloak.logout({ redirectUri: window.location.origin })
      },
      token: keycloak.token,
      userProfile,
      userDisplayName: getDisplayName(userProfile),
    }),
    [isAuthenticated, isLoading, userProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
