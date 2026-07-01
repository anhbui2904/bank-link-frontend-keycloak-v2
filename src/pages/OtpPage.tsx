import { useEffect, useState } from 'react'
import { BankLinkLayout } from '../components/BankLinkLayout'
import { OtpInput } from '../components/OtpInput'
import { confirmOtp, resendOtp } from '../services/bankLinkApi'
import type { LinkResult, PendingLinkData, Step } from '../types'

function OtpIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="white" strokeWidth="1.8" />
      <path d="M9 11V8a3 3 0 016 0v3" stroke="white" strokeWidth="1.8" />
      <circle cx="12" cy="16" r="1.2" fill="white" />
    </svg>
  )
}

function formatTime(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

interface OtpPageProps {
  pendingLink: PendingLinkData
  onBack: () => void
  onSuccess: (result: LinkResult) => void
}

export function OtpPage({ pendingLink, onBack, onSuccess }: OtpPageProps) {
  const { bank, linkId, maskedPhone, otpExpiresIn, resendCooldownIn, demoOtp } = pendingLink
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [expired, setExpired] = useState(false)
  const [locked, setLocked] = useState(false)
  const [countdown, setCountdown] = useState(otpExpiresIn)
  const [resendWait, setResendWait] = useState(resendCooldownIn)

  useEffect(() => {
    if (countdown <= 0) {
      setExpired(true)
      return undefined
    }
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setExpired(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [countdown])

  useEffect(() => {
    if (resendWait <= 0) return undefined
    const timer = setInterval(() => {
      setResendWait((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [resendWait])

  const steps: Step[] = [
    { id: 1, title: 'Chọn ngân hàng', subtitle: bank.name, status: 'done' },
    { id: 2, title: 'Nhập thông tin tài khoản', subtitle: pendingLink.maskedAccountNumber, status: 'done' },
    { id: 3, title: 'Xác thực OTP', subtitle: 'Nhập mã 6 số', status: 'current' },
    { id: 4, title: 'Hoàn tất', subtitle: 'Xác nhận liên kết thành công', status: 'pending' },
  ]

  async function handleConfirm(code: string) {
    if (loading || expired || locked) return
    setLoading(true)
    setError('')
    try {
      const result = await confirmOtp(linkId, code)
      if (result.success) {
        onSuccess({ ...result.data, bank })
      } else {
        setError(result.error.message)
        if (result.error.locked) setLocked(true)
        if (result.error.expired) setExpired(true)
        setOtp('')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleOtpChange(next: string) {
    setOtp(next)
    if (next.length === 6 && !loading && !expired && !locked) {
      void handleConfirm(next)
    }
  }

  async function handleResend() {
    if (resendWait > 0 || loading) return
    setError('')
    const result = await resendOtp(linkId)
    if (result.success) {
      setExpired(false)
      setLocked(false)
      setOtp('')
      setCountdown(result.data.otpExpiresIn)
      setResendWait(result.data.resendCooldownIn)
    } else {
      setError(result.error.message)
    }
  }

  const inputDisabled = loading || expired || locked

  return (
    <BankLinkLayout
      backLabel="Quay lại"
      onBack={onBack}
      pill="Liên kết ngân hàng – An toàn & nhanh chóng"
      headline="Xác thực"
      headlineAccent="mã OTP"
      subtext="Mã OTP đã được gửi tới số điện thoại đăng ký ngân hàng của bạn. Vui lòng nhập mã trong vòng 5 phút."
      steps={steps}
      illustrationVariant="otp"
    >
      <div className="ewallet-card-icon">
        <OtpIcon />
      </div>
      <h2 className="ewallet-card-title">Nhập mã OTP</h2>
      <p className="ewallet-card-subtitle">
        Mã đã gửi tới <strong>{maskedPhone}</strong>
      </p>

      <div className="ewallet-form">
        <OtpInput value={otp} onChange={handleOtpChange} disabled={inputDisabled} />

        <div className="otp-meta">
          {!expired && !locked ? (
            <span className="otp-countdown">
              Mã còn hiệu lực: <strong>{formatTime(countdown)}</strong>
            </span>
          ) : (
            <span className="otp-countdown expired">Mã OTP đã hết hạn</span>
          )}
        </div>

        {error && <p className="ewallet-field-error otp-error">{error}</p>}

        <div className="mock-note">
          <span>
            Demo: mã OTP mock là <strong>{demoOtp}</strong> (hiển thị cho mục đích kiểm thử, không có trong production).
          </span>
        </div>

        <button
          type="button"
          className="ewallet-submit"
          disabled={loading || otp.length !== 6 || inputDisabled}
          onClick={() => handleConfirm(otp)}
        >
          {loading ? 'Đang xác nhận...' : 'Xác nhận'}
        </button>

        <button
          type="button"
          className="ewallet-submit-secondary otp-resend"
          disabled={resendWait > 0 || loading}
          onClick={handleResend}
        >
          {resendWait > 0 ? `Gửi lại mã (${resendWait}s)` : 'Gửi lại mã'}
        </button>
      </div>
    </BankLinkLayout>
  )
}
