import type { Bank } from '../types'

interface BankCardProps {
  bank: Bank
  selected: boolean
  onSelect: (bank: Bank) => void
}

export function BankCard({ bank, selected, onSelect }: BankCardProps) {
  return (
    <button
      type="button"
      className={`bank-card${selected ? ' selected' : ''}`}
      onClick={() => onSelect(bank)}
      aria-pressed={selected}
      aria-label={`Chọn ${bank.name}`}
    >
      <div className="bank-logo" style={{ background: bank.gradient }}>
        {bank.code}
      </div>
      <span>{bank.name}</span>
    </button>
  )
}
