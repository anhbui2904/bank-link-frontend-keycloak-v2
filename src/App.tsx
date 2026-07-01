import { useState } from 'react'
import { SelectBankPage } from './pages/SelectBankPage'
import { BankAccountPage } from './pages/BankAccountPage'
import { OtpPage } from './pages/OtpPage'
import { SuccessPage } from './pages/SuccessPage'
import type { AppStep, Bank, LinkResult, PendingLinkData, VerifyBankAccountResult } from './types'

const STEPS = {
  SELECT: 'select',
  ACCOUNT: 'account',
  OTP: 'otp',
  SUCCESS: 'success',
} as const satisfies Record<string, AppStep>

function App() {
  const [step, setStep] = useState<AppStep>(STEPS.SELECT)
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null)
  const [pendingLink, setPendingLink] = useState<PendingLinkData | null>(null)
  const [linkResult, setLinkResult] = useState<LinkResult | null>(null)

  function handleReset() {
    setStep(STEPS.SELECT)
    setSelectedBank(null)
    setPendingLink(null)
    setLinkResult(null)
  }

  if (step === STEPS.SUCCESS && linkResult) {
    return (
      <SuccessPage
        linkResult={linkResult}
        onHome={handleReset}
        onTopUp={() => {
          window.alert('Chức năng nạp tiền sẽ được triển khai ở luồng Top Up Wallet.')
        }}
      />
    )
  }

  if (step === STEPS.OTP && pendingLink) {
    return (
      <OtpPage
        pendingLink={pendingLink}
        onBack={() => setStep(STEPS.ACCOUNT)}
        onSuccess={(result) => {
          setLinkResult(result)
          setPendingLink(null)
          setStep(STEPS.SUCCESS)
        }}
      />
    )
  }

  if (step === STEPS.ACCOUNT && selectedBank) {
    return (
      <BankAccountPage
        bank={selectedBank}
        onBack={() => setStep(STEPS.SELECT)}
        onVerified={(data: VerifyBankAccountResult) => {
          setPendingLink({ ...data, bank: selectedBank })
          setStep(STEPS.OTP)
        }}
      />
    )
  }

  return (
    <SelectBankPage
      selectedBank={selectedBank}
      onSelectBank={setSelectedBank}
      onContinue={() => {
        if (selectedBank) setStep(STEPS.ACCOUNT)
      }}
    />
  )
}

export default App
