import { useEffect, useRef } from 'react'

interface OtpInputProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function OtpInput({ value, onChange, disabled = false }: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])
  const digits = value.padEnd(6, ' ').slice(0, 6).split('')

  useEffect(() => {
    if (!disabled) {
      inputsRef.current[0]?.focus()
    }
  }, [disabled])

  function updateDigit(index: number, digit: string) {
    const chars = value.padEnd(6, ' ').slice(0, 6).split('')
    chars[index] = digit
    const next = chars.join('').replace(/ /g, '').slice(0, 6)
    onChange(next)
    if (digit && index < 5) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  function handleChange(index: number, e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/\D/g, '')
    if (!raw) {
      updateDigit(index, '')
      return
    }
    if (raw.length > 1) {
      const pasted = raw.slice(0, 6 - index)
      let next = value.slice(0, index)
      next += pasted
      onChange(next.slice(0, 6))
      const focusIndex = Math.min(index + pasted.length, 5)
      inputsRef.current[focusIndex]?.focus()
      return
    }
    updateDigit(index, raw)
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index].trim() && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  return (
    <div className="otp-input-group">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el
          }}
          className="otp-digit"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={digit.trim()}
          disabled={disabled}
          aria-label={`Chữ số OTP ${index + 1}`}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
        />
      ))}
    </div>
  )
}
