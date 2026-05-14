import { useState } from 'react'
import { Search, AlertTriangle, AlertCircle, Info, ShieldAlert } from 'lucide-react'
import { clsx } from 'clsx'
import { MOCK_BUSINESS_RULES } from '../../../services/mock/mock-catalog'
import { CATEGORY_LABELS } from '../../../schemas/business-rule.schema'
import type { JobDraft } from '../../../schemas/pipeline.schema'
import type { RuleCategory, RuleSeverity } from '../../../schemas/business-rule.schema'

const SEVERITY_ICON: Record<RuleSeverity, React.ReactNode> = {
  low: <Info size={13} className="text-blue-400" />,
  medium: <AlertCircle size={13} className="text-amber-400" />,
  high: <AlertTriangle size={13} className="text-orange-400" />,
  critical: <ShieldAlert size={13} className="text-red-400" />,
}

const SEVERITY_BADGE: Record<RuleSeverity, string> = {
  low: 'bg-blue-900/50 text-blue-300 border-blue-700/50',
  medium: 'bg-amber-900/50 text-amber-300 border-amber-700/50',
  high: 'bg-orange-900/50 text-orange-300 border-orange-700/50',
  critical: 'bg-red-900/50 text-red-300 border-red-700/50',
}

const ALL_CATEGORIES = 'all'

interface Props {
  draft: JobDraft
  onChange: (patch: Partial<JobDraft>) => void
}

export function Step3Rules({ draft, onChange }: Props) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<RuleCategory | 'all'>(ALL_CATEGORIES)
  const [severityFilter, setSeverityFilter] = useState<RuleSeverity | 'all'>(ALL_CATEGORIES)

  const categories = Array.from(new Set(MOCK_BUSINESS_RULES.map((r) => r.category)))

  const filtered = MOCK_BUSINESS_RULES.filter((r) => {
    if (categoryFilter !== ALL_CATEGORIES && r.category !== categoryFilter) return false
    if (severityFilter !== ALL_CATEGORIES && r.severity !== severityFilter) return false
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) &&
        !r.description.toLowerCase().includes(search.toLowerCase()) &&
        !r.id.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function toggleRule(id: string) {
    const current = new Set(draft.selectedRuleIds)
    if (current.has(id)) current.delete(id)
    else current.add(id)
    onChange({ selectedRuleIds: [...current] })
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-white">Business Rules Inventory</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Select the AML rules this pipeline must enforce.{' '}
          <span className="text-blue-400">{draft.selectedRuleIds.length} selected</span>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-40">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search rules…"
            className="w-full pl-8 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as RuleCategory | 'all')}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
        </select>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as RuleSeverity | 'all')}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="all">All severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Rules list */}
      <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
        {filtered.map((rule) => {
          const selected = draft.selectedRuleIds.includes(rule.id)
          return (
            <div
              key={rule.id}
              onClick={() => toggleRule(rule.id)}
              className={clsx(
                'flex items-start gap-3 border rounded-xl px-4 py-3 cursor-pointer transition-all',
                selected
                  ? 'border-blue-600 bg-blue-950/30'
                  : 'border-slate-800 bg-slate-900 hover:border-slate-700',
              )}
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={() => toggleRule(rule.id)}
                onClick={(e) => e.stopPropagation()}
                className="mt-0.5 shrink-0 accent-blue-500"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  {SEVERITY_ICON[rule.severity]}
                  <span className="text-xs font-mono text-slate-400">{rule.id}</span>
                  <span className={clsx('inline-flex px-1.5 py-0.5 rounded border text-xs font-medium', SEVERITY_BADGE[rule.severity])}>
                    {rule.severity}
                  </span>
                  <span className="text-xs text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">
                    {CATEGORY_LABELS[rule.category]}
                  </span>
                </div>
                <p className="text-sm font-medium text-white leading-snug">{rule.name}</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{rule.description}</p>
                <div className="flex items-center gap-3 mt-1.5 flex-wrap text-xs text-slate-600">
                  {rule.regulation && <span>Reg: {rule.regulation}</span>}
                  <span>v{rule.version}</span>
                  <span>Requires: {rule.inputDatasets.join(', ')}</span>
                </div>
              </div>
            </div>
          )
        })}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-slate-500 py-8">No rules match your search.</p>
        )}
      </div>
    </div>
  )
}
