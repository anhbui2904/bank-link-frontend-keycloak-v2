export interface Bank {
  id: string
  code: string
  name: string
  gradient: string
}

export type StepStatus = 'done' | 'current' | 'pending'

export interface Step {
  id: number
  title: string
  subtitle: string
  status: StepStatus
}

export type IllustrationVariant = 'select' | 'account' | 'otp' | 'success'

export interface VerifyBankAccountPayload {
  bankId: string
  bankCode: string
  accountNumber: string
  accountHolderName: string
  phone: string
}

export interface PendingLinkData {
  linkId: string
  bankId: string
  bankCode: string
  accountNumber: string
  accountHolderName: string
  phone: string
  status: 'PENDING_OTP'
  otpExpiresIn: number
  resendCooldownIn: number
  maskedPhone: string
  demoOtp: string
  maskedAccountNumber: string
  bank: Bank
}

export interface LinkResult {
  linkId: string
  bankId: string
  bankCode: string
  accountNumber: string
  accountHolderName: string
  phone: string
  status: 'LINKED'
  maskedAccountNumber: string
  bank: Bank
}

export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiErrorBody {
  code: string
  message: string
  locked?: boolean
  expired?: boolean
  remaining?: number
  waitSec?: number
}

export interface ApiError {
  success: false
  error: ApiErrorBody
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export interface VerifyBankAccountResult {
  linkId: string
  bankId: string
  bankCode: string
  accountNumber: string
  accountHolderName: string
  phone: string
  status: 'PENDING_OTP'
  otpExpiresIn: number
  resendCooldownIn: number
  maskedPhone: string
  demoOtp: string
  maskedAccountNumber: string
}

export interface ResendOtpResult {
  otpExpiresIn: number
  resendCooldownIn: number
  demoOtp: string
}

export type AppStep = 'select' | 'account' | 'otp' | 'success'

export type AccountFormField = 'accountNumber' | 'accountHolderName' | 'phone'

export type AccountFormErrors = Record<AccountFormField, string>

export type AccountFormTouched = Partial<Record<AccountFormField, boolean>>
