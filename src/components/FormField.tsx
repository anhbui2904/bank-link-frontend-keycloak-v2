import type { ReactNode } from 'react'
import { useState } from 'react'

interface FormFieldProps {
  label: string
  icon: ReactNode
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: () => void
  placeholder?: string
  error?: string
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
  maxLength?: number
  name: string
}

export function FormField({
  label,
  icon,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  inputMode,
  maxLength,
  name,
}: FormFieldProps) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="field-group">
      <label className="field-label" htmlFor={name}>
        {label}
      </label>
      <div className={`ewallet-field${focused ? ' focused' : ''}`}>
        <span className="ewallet-field-icon">{icon}</span>
        <input
          id={name}
          name={name}
          className="ewallet-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          inputMode={inputMode}
          maxLength={maxLength}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false)
            onBlur?.()
          }}
          autoComplete="off"
        />
      </div>
      {error && <p className="ewallet-field-error">{error}</p>}
    </div>
  )
}
