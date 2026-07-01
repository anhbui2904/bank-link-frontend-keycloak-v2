import { useState } from 'react'
import { BankLinkLayout } from '../components/BankLinkLayout'
import { FormField } from '../components/FormField'
import { verifyBankAccount } from '../services/bankLinkApi'
import type {
  AccountFormErrors,
  AccountFormField,
  AccountFormTouched,
  Bank,
  Step,
  VerifyBankAccountResult,
} from '../types'

function AccountIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" stroke="white" strokeWidth="1.6" />
      <path d="M5 19c0-3.3 3-5.6 7-5.6s7 2.3 7 5.6" stroke="white" strokeWidth="1.6" />
    </svg>
  )
}

function CardNumberIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="2" stroke="#94a3b8" strokeWidth="1.6" />
      <path d="M3 10h18" stroke="#94a3b8" strokeWidth="1.6" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" stroke="#94a3b8" strokeWidth="1.6" />
      <path d="M5 19c0-3.3 3-5.6 7-5.6s7 2.3 7 5.6" stroke="#94a3b8" strokeWidth="1.6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="2" width="10" height="20" rx="2" stroke="#94a3b8" strokeWidth="1.6" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: 'none', marginTop: '1px' }}>
      <circle cx="12" cy="12" r="9" stroke="#92400e" strokeWidth="1.6" />
      <path d="M12 8v5M12 16h.01" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function validateAccountNumber(value: string): string {
  if (!value.trim()) return 'Vui lòng nhập số tài khoản hoặc số thẻ.'
  if (!/^\d+$/.test(value)) return 'Chỉ được nhập số.'
  if (value.length < 6 || value.length > 19) return 'Số tài khoản phải từ 6 đến 19 ký tự.'
  return ''
}

function validateAccountHolderName(value: string): string {
  if (!value.trim()) return 'Vui lòng nhập tên chủ tài khoản.'
  if (!/^[A-Z\s]+$/.test(value)) return 'Tên chỉ được chứa chữ cái và khoảng trắng.'
  return ''
}

function validatePhone(value: string): string {
  if (!value.trim()) return 'Vui lòng nhập số điện thoại.'
  if (!/^0\d{9}$/.test(value)) return 'Số điện thoại phải có 10 số và bắt đầu bằng 0.'
  return ''
}

interface BankAccountPageProps {
  bank: Bank
  onBack: () => void
  onVerified: (data: VerifyBankAccountResult) => void
}

export function BankAccountPage({ bank, onBack, onVerified }: BankAccountPageProps) {
  const [accountNumber, setAccountNumber] = useState('')
  const [accountHolderName, setAccountHolderName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<AccountFormErrors>({
    accountNumber: '',
    accountHolderName: '',
    phone: '',
  })
  const [touched, setTouched] = useState<AccountFormTouched>({})
  const [loading, setLoading] = useState(false)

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
      subtitle: 'Số tài khoản và tên chủ tài khoản',
      status: 'current',
    },
    {
      id: 3,
      title: 'Xác thực OTP',
      subtitle: 'Nhập mã gửi qua SMS',
      status: 'pending',
    },
    {
      id: 4,
      title: 'Hoàn tất',
      subtitle: 'Xác nhận liên kết thành công',
      status: 'pending',
    },
  ]

  function getFieldError(field: AccountFormField, value: string): string {
    if (field === 'accountNumber') return validateAccountNumber(value)
    if (field === 'accountHolderName') return validateAccountHolderName(value)
    return validatePhone(value)
  }

  function getFieldValue(field: AccountFormField): string {
    if (field === 'accountNumber') return accountNumber
    if (field === 'accountHolderName') return accountHolderName
    return phone
  }

  function validateAll(): boolean {
    const nextErrors: AccountFormErrors = {
      accountNumber: validateAccountNumber(accountNumber),
      accountHolderName: validateAccountHolderName(accountHolderName),
      phone: validatePhone(phone),
    }
    setErrors(nextErrors)
    setTouched({ accountNumber: true, accountHolderName: true, phone: true })
    return !Object.values(nextErrors).some(Boolean)
  }

  function handleBlur(field: AccountFormField) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: getFieldError(field, getFieldValue(field)) }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validateAll() || loading) return

    setLoading(true)
    try {
      const result = await verifyBankAccount({
        bankId: bank.id,
        bankCode: bank.code,
        accountNumber,
        accountHolderName,
        phone,
      })
      if (result.success) {
        onVerified(result.data)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <BankLinkLayout
      backLabel="Đổi ngân hàng"
      onBack={onBack}
      pill="Liên kết ngân hàng – An toàn & nhanh chóng"
      headline="Nhập thông tin"
      headlineAccent="tài khoản ngân hàng"
      subtext="Đảm bảo tên chủ tài khoản nhập đúng theo thông tin đã đăng ký tại ngân hàng để liên kết thành công."
      steps={steps}
      illustrationVariant="account"
    >
      <div className="ewallet-card-icon">
        <AccountIcon />
      </div>
      <h2 className="ewallet-card-title">Thông tin tài khoản</h2>
      <p className="ewallet-card-subtitle">Nhập đúng thông tin theo đăng ký ngân hàng</p>

      <form className="ewallet-form" onSubmit={handleSubmit} noValidate>
        <div className="selected-bank-chip">
          <div className="bank-logo" style={{ background: bank.gradient }}>
            {bank.code}
          </div>
          <div className="info">
            <strong>{bank.name}</strong>
            <small>Ngân hàng đã chọn</small>
          </div>
          <button type="button" className="change" onClick={onBack}>
            Đổi
          </button>
        </div>

        <FormField
          label="Số tài khoản / Số thẻ"
          name="accountNumber"
          icon={<CardNumberIcon />}
          value={accountNumber}
          onChange={(e) => {
            const next = e.target.value.replace(/\D/g, '').slice(0, 19)
            setAccountNumber(next)
            if (touched.accountNumber) {
              setErrors((prev) => ({ ...prev, accountNumber: validateAccountNumber(next) }))
            }
          }}
          onBlur={() => handleBlur('accountNumber')}
          placeholder="Nhập số tài khoản"
          inputMode="numeric"
          maxLength={19}
          error={touched.accountNumber ? errors.accountNumber : ''}
        />

        <FormField
          label="Tên chủ tài khoản"
          name="accountHolderName"
          icon={<UserIcon />}
          value={accountHolderName}
          onChange={(e) => {
            const next = e.target.value.toUpperCase()
            setAccountHolderName(next)
            if (touched.accountHolderName) {
              setErrors((prev) => ({ ...prev, accountHolderName: validateAccountHolderName(next) }))
            }
          }}
          onBlur={() => handleBlur('accountHolderName')}
          placeholder="Tên theo đăng ký ngân hàng"
          error={touched.accountHolderName ? errors.accountHolderName : ''}
        />

        <FormField
          label="Số điện thoại đăng ký ngân hàng"
          name="phone"
          icon={<PhoneIcon />}
          value={phone}
          onChange={(e) => {
            const next = e.target.value.replace(/\D/g, '').slice(0, 10)
            setPhone(next)
            if (touched.phone) {
              setErrors((prev) => ({ ...prev, phone: validatePhone(next) }))
            }
          }}
          onBlur={() => handleBlur('phone')}
          placeholder="Số điện thoại"
          inputMode="numeric"
          maxLength={10}
          error={touched.phone ? errors.phone : ''}
        />

        <div className="mock-note">
          <InfoIcon />
          <span>
            Hệ thống sẽ gửi mã OTP tới số điện thoại đăng ký ngân hàng sau khi xác thực thông tin tài khoản.
          </span>
        </div>

        <button type="submit" className="ewallet-submit" disabled={loading}>
          {loading ? 'Đang xác thực...' : 'Tiếp tục'}
        </button>
      </form>
    </BankLinkLayout>
  )
}
