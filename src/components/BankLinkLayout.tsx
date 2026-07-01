import type { ReactNode } from 'react'
import { useAuth } from '../auth/useAuth'
import { StepIndicator } from './StepIndicator'
import type { IllustrationVariant, Step } from '../types'

function WalletIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="3" stroke="white" strokeWidth="1.8" />
      <path d="M3 9h18" stroke="white" strokeWidth="1.8" />
      <circle cx="17" cy="14" r="1.3" fill="white" />
    </svg>
  )
}

function BackArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 19l-7-7 7-7" stroke="#1e1b3a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

interface BankIllustrationProps {
  variant?: IllustrationVariant
}

function BankIllustration({ variant = 'select' }: BankIllustrationProps) {
  if (variant === 'otp') {
    return (
      <div className="ewallet-illustration">
        <span className="ewallet-orbit-ring" />
        <span className="ewallet-badge b1">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="7" y="2" width="10" height="20" rx="2" stroke="white" strokeWidth="1.8" />
          </svg>
        </span>
        <span className="ewallet-badge b2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" stroke="white" strokeWidth="1.8" />
            <path d="M9 11V8a3 3 0 016 0v3" stroke="white" strokeWidth="1.8" />
          </svg>
        </span>
        <span className="ewallet-badge b3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 6v6l4 2" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.8" />
          </svg>
        </span>
        <div className="ewallet-bank-3d">
          <svg width="200" height="200" viewBox="0 0 220 220" fill="none" aria-hidden="true">
            <rect x="30" y="90" width="160" height="90" rx="14" fill="url(#gOtp)" />
            <rect x="30" y="90" width="160" height="26" rx="14" fill="#fff" opacity="0.18" />
            <text x="110" y="145" textAnchor="middle" fill="white" fontSize="28" fontWeight="800" opacity="0.9">
              OTP
            </text>
            <defs>
              <linearGradient id="gOtp" x1="30" y1="90" x2="190" y2="180" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8b5cf6" />
                <stop offset="1" stopColor="#6d28d9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    )
  }

  if (variant === 'success') {
    return (
      <div className="ewallet-illustration">
        <span className="ewallet-orbit-ring" />
        <span className="ewallet-badge b1">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="ewallet-badge b2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2v20M16 6.5C16 4.6 14.2 3.5 12 3.5S8 4.6 8 6.5c0 4 8 2.7 8 7 0 2-1.8 3.5-4 3.5s-4-1.1-4-3" stroke="white" strokeWidth="1.8" />
          </svg>
        </span>
        <span className="ewallet-badge b3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 11l18-8-8 18-2-8-8-2z" fill="white" />
          </svg>
        </span>
        <div className="ewallet-bank-3d">
          <svg width="200" height="200" viewBox="0 0 220 220" fill="none" aria-hidden="true">
            <circle cx="110" cy="110" r="78" fill="url(#g3)" />
            <path d="M78 112l22 22 42-46" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <defs>
              <linearGradient id="g3" x1="32" y1="32" x2="188" y2="188" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22c55e" />
                <stop offset="1" stopColor="#16a34a" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    )
  }

  if (variant === 'account') {
    return (
      <div className="ewallet-illustration">
        <span className="ewallet-orbit-ring" />
        <span className="ewallet-badge b1">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="8" r="3.2" stroke="white" strokeWidth="1.6" />
            <path d="M5 19c0-3.3 3-5.6 7-5.6s7 2.3 7 5.6" stroke="white" strokeWidth="1.6" />
          </svg>
        </span>
        <span className="ewallet-badge b2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="6" width="14" height="13" rx="2" stroke="white" strokeWidth="1.8" />
            <path d="M9 10h6M9 13h4" stroke="white" strokeWidth="1.6" />
          </svg>
        </span>
        <span className="ewallet-badge b3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="6" y="11" width="12" height="9" rx="2" stroke="white" strokeWidth="1.8" />
            <path d="M9 11V8a3 3 0 016 0v3" stroke="white" strokeWidth="1.8" />
          </svg>
        </span>
        <div className="ewallet-bank-3d">
          <svg width="200" height="200" viewBox="0 0 220 220" fill="none" aria-hidden="true">
            <rect x="30" y="90" width="160" height="90" rx="14" fill="url(#g2)" />
            <rect x="30" y="90" width="160" height="26" rx="14" fill="#fff" opacity="0.18" />
            <path d="M40 90l70-45 70 45" stroke="#fff" strokeWidth="6" strokeLinejoin="round" opacity="0.85" fill="none" />
            <rect x="55" y="120" width="14" height="40" fill="#fff" opacity="0.5" />
            <rect x="103" y="120" width="14" height="40" fill="#fff" opacity="0.5" />
            <rect x="151" y="120" width="14" height="40" fill="#fff" opacity="0.5" />
            <defs>
              <linearGradient id="g2" x1="30" y1="90" x2="190" y2="180" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8b5cf6" />
                <stop offset="1" stopColor="#6d28d9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div className="ewallet-illustration">
      <span className="ewallet-orbit-ring" />
      <span className="ewallet-badge b1">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2v20M16 6.5C16 4.6 14.2 3.5 12 3.5S8 4.6 8 6.5c0 4 8 2.7 8 7 0 2-1.8 3.5-4 3.5s-4-1.1-4-3" stroke="white" strokeWidth="1.8" />
        </svg>
      </span>
      <span className="ewallet-badge b2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="9" width="16" height="11" rx="1.5" stroke="white" strokeWidth="1.8" />
          <path d="M2 7h20" stroke="white" strokeWidth="1.8" />
        </svg>
      </span>
      <span className="ewallet-badge b3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="ewallet-bank-3d">
        <svg width="200" height="200" viewBox="0 0 220 220" fill="none" aria-hidden="true">
          <rect x="30" y="90" width="160" height="90" rx="14" fill="url(#g1)" />
          <rect x="30" y="90" width="160" height="26" rx="14" fill="#fff" opacity="0.18" />
          <path d="M40 90l70-45 70 45" stroke="#fff" strokeWidth="6" strokeLinejoin="round" opacity="0.85" fill="none" />
          <rect x="55" y="120" width="14" height="40" fill="#fff" opacity="0.5" />
          <rect x="103" y="120" width="14" height="40" fill="#fff" opacity="0.5" />
          <rect x="151" y="120" width="14" height="40" fill="#fff" opacity="0.5" />
          <defs>
            <linearGradient id="g1" x1="30" y1="90" x2="190" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}

interface BankLinkLayoutProps {
  backLabel?: string
  onBack?: () => void
  pill: string
  headline: string
  headlineAccent: string
  subtext: string
  steps: Step[]
  illustrationVariant?: IllustrationVariant
  children: ReactNode
}

export function BankLinkLayout({
  backLabel = 'Về Dashboard',
  onBack,
  pill,
  headline,
  headlineAccent,
  subtext,
  steps,
  illustrationVariant = 'select',
  children,
}: BankLinkLayoutProps) {
  const { userDisplayName, logout } = useAuth()

  return (
    <div className="ewallet-page">
      <div className="ewallet-left">
        <div className="ewallet-left-top">
          <div className="ewallet-brand">
            <span className="ewallet-brand-icon">
              <WalletIcon />
            </span>
            <span className="ewallet-brand-name">E-Wallet</span>
          </div>
          <div className="ewallet-top-actions">
            {onBack && (
              <button type="button" className="ewallet-back-link" onClick={onBack}>
                <BackArrowIcon />
                {backLabel}
              </button>
            )}
            <div className="ewallet-user-chip">
              <span className="ewallet-user-name">{userDisplayName}</span>
              <button type="button" className="ewallet-logout-btn" onClick={logout}>
                Đăng xuất
              </button>
            </div>
          </div>
        </div>

        <div className="ewallet-left-content">
          <span className="ewallet-pill">{pill}</span>
          <h1 className="ewallet-headline">
            {headline}
            <br />
            <span className="ewallet-headline-accent">{headlineAccent}</span>
          </h1>
          <p className="ewallet-subtext">{subtext}</p>
          <StepIndicator steps={steps} />
          <BankIllustration variant={illustrationVariant} />
        </div>

        <div className="ewallet-left-footer">
          <span>© 2024 E-Wallet. Tất cả quyền được bảo lưu.</span>
          <a href="#">Điều khoản sử dụng</a>
          <a href="#">Trợ giúp</a>
        </div>
      </div>

      <div className="ewallet-right">
        <div className="ewallet-card">{children}</div>
      </div>
    </div>
  )
}
