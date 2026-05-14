import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Cloud, Check } from 'lucide-react'
import { clsx } from 'clsx'
import { useAccountFilter, ALL_ACCOUNTS_ID } from '../../hooks/useAccountFilter'
import { ACCOUNT_TYPE_LABELS } from '../../schemas/aws-account.schema'
import type { AwsAccount } from '../../schemas/aws-account.schema'

function AccountTypePill({ type }: { type: AwsAccount['type'] }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium border',
        type === 'producer'
          ? 'bg-emerald-900/50 text-emerald-300 border-emerald-700/50'
          : 'bg-blue-900/50 text-blue-300 border-blue-700/50',
      )}
    >
      {ACCOUNT_TYPE_LABELS[type]}
    </span>
  )
}

export function AccountSelector() {
  const { selectedAccountId, setSelectedAccountId, accounts, selectedAccount } = useAccountFilter()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const label =
    selectedAccountId === ALL_ACCOUNTS_ID
      ? 'All Accounts'
      : (selectedAccount?.alias ?? selectedAccountId)

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-lg text-sm text-slate-200 transition-all"
      >
        <Cloud size={14} className="text-slate-400 shrink-0" />
        <span className="max-w-[160px] truncate">{label}</span>
        {selectedAccount && (
          <AccountTypePill type={selectedAccount.type} />
        )}
        <ChevronDown size={14} className={clsx('text-slate-400 transition-transform shrink-0', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-slate-800">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">AWS Account</p>
          </div>

          {/* All accounts option */}
          <button
            onClick={() => { setSelectedAccountId(ALL_ACCOUNTS_ID); setOpen(false) }}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800 transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
              <Cloud size={15} className="text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white">All Accounts</div>
              <div className="text-xs text-slate-500">View data across all accounts</div>
            </div>
            {selectedAccountId === ALL_ACCOUNTS_ID && (
              <Check size={14} className="text-blue-400 shrink-0" />
            )}
          </button>

          <div className="border-t border-slate-800" />

          {accounts.map((account) => (
            <button
              key={account.id}
              onClick={() => { setSelectedAccountId(account.id); setOpen(false) }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800 transition-colors text-left"
            >
              <div className={clsx(
                'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                account.type === 'producer' ? 'bg-emerald-900/50' : 'bg-blue-900/50',
              )}>
                <Cloud size={15} className={account.type === 'producer' ? 'text-emerald-400' : 'text-blue-400'} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-white">{account.alias}</span>
                  <AccountTypePill type={account.type} />
                </div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">
                  {account.id} &middot; {account.region}
                </div>
              </div>
              {selectedAccountId === account.id && (
                <Check size={14} className="text-blue-400 shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
