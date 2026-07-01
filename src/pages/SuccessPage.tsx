import { BankLinkLayout } from '../components/BankLinkLayout'
import type { LinkResult, Step } from '../types'

function SuccessIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StatusCheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="#16a34a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface SuccessPageProps {
  linkResult: LinkResult
  onHome: () => void
  onTopUp: () => void
}

export function SuccessPage({ linkResult, onHome, onTopUp }: SuccessPageProps) {
  const { bank, accountHolderName, maskedAccountNumber } = linkResult

  const steps: Step[] = [
    {
      id: 1,
      title: 'Chọn ngân hàng',
      subtitle: bank.name,
      status: 'done',
    },
    {
      id: 2,
      title: 'Nhập thông tin tài khoản',
      subtitle: maskedAccountNumber,
      status: 'done',
    },
    {
      id: 3,
      title: 'Xác thực OTP',
      subtitle: 'Đã xác thực',
      status: 'done',
    },
    {
      id: 4,
      title: 'Hoàn tất',
      subtitle: 'Đã liên kết thành công',
      status: 'current',
    },
  ]

  return (
    <BankLinkLayout
      pill="Liên kết ngân hàng – An toàn & nhanh chóng"
      headline="Liên kết thành công"
      headlineAccent="Bắt đầu sử dụng ngay"
      subtext="Tài khoản ngân hàng của bạn đã được liên kết. Bạn có thể nạp tiền, chuyển tiền và thanh toán ngay bây giờ."
      steps={steps}
      illustrationVariant="success"
    >
      <div className="ewallet-card-icon success">
        <SuccessIcon />
      </div>
      <h2 className="ewallet-card-title">Liên kết thành công!</h2>
      <p className="ewallet-card-subtitle">Tài khoản ngân hàng đã được liên kết với ví E-Wallet</p>

      <div className="ewallet-form">
        <div className="link-summary">
          <div className="link-summary-row">
            <span>Ngân hàng</span>
            <span>{bank.name}</span>
          </div>
          <div className="link-summary-row">
            <span>Số tài khoản</span>
            <span>{maskedAccountNumber}</span>
          </div>
          <div className="link-summary-row">
            <span>Chủ tài khoản</span>
            <span>{accountHolderName}</span>
          </div>
          <div className="link-summary-row">
            <span>Trạng thái</span>
            <span className="status-badge">
              <StatusCheckIcon />
              Đã liên kết
            </span>
          </div>
        </div>

        <button type="button" className="ewallet-submit success-btn" onClick={onTopUp}>
          Nạp tiền ngay
        </button>
        <button type="button" className="ewallet-submit-secondary" onClick={onHome}>
          Về trang chủ
        </button>
      </div>
    </BankLinkLayout>
  )
}
