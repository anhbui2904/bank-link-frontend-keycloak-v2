import type { ReactNode } from 'react'
import { useAuth } from '../auth/useAuth'

interface AuthGateProps {
  children: ReactNode
}

export function AuthGate({ children }: AuthGateProps) {
  const { isLoading, isAuthenticated } = useAuth()

  if (isLoading) {
    return (
      <div className="auth-loading-page">
        <div className="auth-loading-card">
          <div className="auth-loading-spinner" aria-hidden="true" />
          <h1>Đang xác thực...</h1>
          <p>Đang kết nối Keycloak (OAuth2 Authorization Code + PKCE)</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-loading-page">
        <div className="auth-loading-card">
          <h1>Chưa đăng nhập</h1>
          <p>Vui lòng đăng nhập qua Keycloak để tiếp tục.</p>
        </div>
      </div>
    )
  }

  return children
}
