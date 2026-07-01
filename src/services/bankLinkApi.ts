import { MOCK_BANKS } from '../data/mockBanks'
import type {
  ApiResponse,
  Bank,
  ResendOtpResult,
  VerifyBankAccountPayload,
  VerifyBankAccountResult,
} from '../types'

const MOCK_DELAY_MS = 1000
const MOCK_OTP = '123456'
const OTP_TTL_SEC = 300
const MAX_OTP_ATTEMPTS = 3
const LOCKOUT_SEC = 300
const RESEND_COOLDOWN_SEC = 60

interface PendingLinkRecord {
  bankId: string
  bankCode: string
  accountNumber: string
  accountHolderName: string
  phone: string
  otp: string
  expiresAt: number
  attempts: number
  lockedUntil: number | null
  lastSentAt: number
}

const pendingLinks = new Map<string, PendingLinkRecord>()

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function maskPhone(phone: string): string {
  const digits = String(phone).replace(/\D/g, '')
  if (digits.length < 4) return digits
  return `${digits.slice(0, 3)}****${digits.slice(-3)}`
}

export function maskAccountNumber(accountNumber: string): string {
  const digits = String(accountNumber).replace(/\D/g, '')
  if (digits.length <= 4) return digits
  return `****${digits.slice(-4)}`
}

export async function getSupportedBanks(): Promise<ApiResponse<Bank[]>> {
  await delay(300)
  return { success: true, data: MOCK_BANKS }
}

export async function verifyBankAccount(
  payload: VerifyBankAccountPayload,
): Promise<ApiResponse<VerifyBankAccountResult>> {
  await delay(MOCK_DELAY_MS)
  const { bankId, bankCode, accountNumber, accountHolderName, phone } = payload
  const linkId = `link_${Date.now()}`

  pendingLinks.set(linkId, {
    bankId,
    bankCode,
    accountNumber,
    accountHolderName,
    phone,
    otp: MOCK_OTP,
    expiresAt: Date.now() + OTP_TTL_SEC * 1000,
    attempts: 0,
    lockedUntil: null,
    lastSentAt: Date.now(),
  })

  return {
    success: true,
    data: {
      linkId,
      bankId,
      bankCode,
      accountNumber,
      accountHolderName,
      phone,
      status: 'PENDING_OTP',
      otpExpiresIn: OTP_TTL_SEC,
      resendCooldownIn: RESEND_COOLDOWN_SEC,
      maskedPhone: maskPhone(phone),
      demoOtp: MOCK_OTP,
      maskedAccountNumber: maskAccountNumber(accountNumber),
    },
  }
}

export async function confirmOtp(
  linkId: string,
  otp: string,
): Promise<
  ApiResponse<
    Omit<VerifyBankAccountResult, 'status' | 'otpExpiresIn' | 'resendCooldownIn' | 'demoOtp' | 'maskedPhone'> & {
      status: 'LINKED'
      maskedAccountNumber: string
    }
  >
> {
  await delay(MOCK_DELAY_MS)
  const link = pendingLinks.get(linkId)

  if (!link) {
    return {
      success: false,
      error: {
        code: 'OTP_002',
        message: 'Mã OTP đã hết hạn. Vui lòng yêu cầu gửi lại.',
      },
    }
  }

  if (link.lockedUntil && Date.now() < link.lockedUntil) {
    const waitSec = Math.ceil((link.lockedUntil - Date.now()) / 1000)
    return {
      success: false,
      error: {
        code: 'OTP_003',
        message: `Bạn đã nhập sai quá 3 lần. Vui lòng thử lại sau ${formatCountdown(waitSec)}.`,
        locked: true,
      },
    }
  }

  if (Date.now() > link.expiresAt) {
    return {
      success: false,
      error: {
        code: 'OTP_002',
        message: 'Mã OTP đã hết hạn. Vui lòng yêu cầu gửi lại.',
        expired: true,
      },
    }
  }

  if (otp !== link.otp) {
    link.attempts += 1
    const remaining = MAX_OTP_ATTEMPTS - link.attempts

    if (remaining <= 0) {
      link.lockedUntil = Date.now() + LOCKOUT_SEC * 1000
      return {
        success: false,
        error: {
          code: 'OTP_003',
          message: 'Bạn đã nhập sai quá 3 lần. Luồng liên kết bị khóa tạm thời 5 phút.',
          locked: true,
        },
      }
    }

    return {
      success: false,
      error: {
        code: 'OTP_001',
        message: `Mã OTP không đúng. Bạn còn ${remaining} lần thử.`,
        remaining,
      },
    }
  }

  pendingLinks.delete(linkId)

  return {
    success: true,
    data: {
      linkId,
      bankId: link.bankId,
      bankCode: link.bankCode,
      accountNumber: link.accountNumber,
      accountHolderName: link.accountHolderName,
      phone: link.phone,
      status: 'LINKED',
      maskedAccountNumber: maskAccountNumber(link.accountNumber),
    },
  }
}

export async function resendOtp(linkId: string): Promise<ApiResponse<ResendOtpResult>> {
  await delay(500)
  const link = pendingLinks.get(linkId)

  if (!link) {
    return {
      success: false,
      error: {
        code: 'OTP_002',
        message: 'Phiên xác thực không hợp lệ. Vui lòng quay lại bước trước.',
      },
    }
  }

  const elapsed = (Date.now() - link.lastSentAt) / 1000
  if (elapsed < RESEND_COOLDOWN_SEC) {
    return {
      success: false,
      error: {
        code: 'OTP_RESEND_COOLDOWN',
        message: `Vui lòng đợi ${Math.ceil(RESEND_COOLDOWN_SEC - elapsed)} giây trước khi gửi lại.`,
        waitSec: Math.ceil(RESEND_COOLDOWN_SEC - elapsed),
      },
    }
  }

  link.otp = MOCK_OTP
  link.expiresAt = Date.now() + OTP_TTL_SEC * 1000
  link.attempts = 0
  link.lockedUntil = null
  link.lastSentAt = Date.now()

  return {
    success: true,
    data: {
      otpExpiresIn: OTP_TTL_SEC,
      resendCooldownIn: RESEND_COOLDOWN_SEC,
      demoOtp: MOCK_OTP,
    },
  }
}

function formatCountdown(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}
