import { useEffect, useMemo, useState } from 'react'
import { BankCard } from '../components/BankCard'
import { BankLinkLayout } from '../components/BankLinkLayout'
import { getSupportedBanks } from '../services/bankLinkApi'
import type { Bank, Step } from '../types'

const INITIAL_VISIBLE = 6

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="#94a3b8" strokeWidth="1.8" />
      <path d="M21 21l-4.3-4.3" stroke="#94a3b8" strokeWidth="1.8" />
    </svg>
  )
}

function BankIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="9" width="16" height="11" rx="1.5" stroke="white" strokeWidth="1.8" />
      <path d="M2 7h20" stroke="white" strokeWidth="1.8" />
    </svg>
  )
}

interface SelectBankPageProps {
  selectedBank: Bank | null
  onSelectBank: (bank: Bank) => void
  onContinue: () => void
}

export function SelectBankPage({ selectedBank, onSelectBank, onContinue }: SelectBankPageProps) {
  const [banks, setBanks] = useState<Bank[]>([])
  const [search, setSearch] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    getSupportedBanks()
      .then((res) => {
        if (active && res.success) setBanks(res.data)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filteredBanks = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return banks
    return banks.filter(
      (bank) =>
        bank.name.toLowerCase().includes(query) ||
        bank.code.toLowerCase().includes(query),
    )
  }, [banks, search])

  const visibleBanks = showAll ? filteredBanks : filteredBanks.slice(0, INITIAL_VISIBLE)
  const canShowMore = !showAll && filteredBanks.length > INITIAL_VISIBLE

  const steps: Step[] = [
    {
      id: 1,
      title: 'Chọn ngân hàng',
      subtitle: 'Chọn ngân hàng bạn muốn liên kết',
      status: 'current',
    },
    {
      id: 2,
      title: 'Nhập thông tin tài khoản',
      subtitle: 'Số tài khoản và tên chủ tài khoản',
      status: 'pending',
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

  return (
    <BankLinkLayout
      pill="Liên kết ngân hàng – An toàn & nhanh chóng"
      headline="Liên kết tài khoản"
      headlineAccent="Ngân hàng của bạn"
      subtext="Liên kết tài khoản ngân hàng để nạp tiền vào ví, chuyển tiền và thanh toán nhanh chóng, an toàn."
      steps={steps}
      illustrationVariant="select"
    >
      <div className="ewallet-card-icon">
        <BankIcon />
      </div>
      <h2 className="ewallet-card-title">Chọn ngân hàng</h2>
      <p className="ewallet-card-subtitle">Chọn ngân hàng bạn muốn liên kết với ví</p>

      <div className="ewallet-form">
        <div className="search-box">
          <SearchIcon />
          <input
            type="search"
            placeholder="Tìm ngân hàng..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setShowAll(false)
            }}
            aria-label="Tìm ngân hàng"
          />
        </div>

        {loading ? (
          <p className="empty-banks">Đang tải danh sách ngân hàng...</p>
        ) : visibleBanks.length === 0 ? (
          <p className="empty-banks">Không tìm thấy ngân hàng phù hợp.</p>
        ) : (
          <div className="bank-grid">
            {visibleBanks.map((bank) => (
              <BankCard
                key={bank.id}
                bank={bank}
                selected={selectedBank?.id === bank.id}
                onSelect={onSelectBank}
              />
            ))}
          </div>
        )}

        {canShowMore && (
          <button type="button" className="see-more" onClick={() => setShowAll(true)}>
            Xem thêm ngân hàng ›
          </button>
        )}

        <button
          type="button"
          className="ewallet-submit"
          disabled={!selectedBank}
          onClick={onContinue}
        >
          Tiếp tục
        </button>
      </div>
    </BankLinkLayout>
  )
}
