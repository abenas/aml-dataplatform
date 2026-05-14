import { useState } from 'react'
import { Search, X, ChevronDown, ChevronUp } from 'lucide-react'
import { clsx } from 'clsx'
import { MOCK_DATASETS } from '../../../services/mock/mock-catalog'
import { DOMAIN_LABELS } from '../../../schemas/dataset.schema'
import type { Dataset } from '../../../schemas/dataset.schema'
import type { JobDraft } from '../../../schemas/pipeline.schema'

const DOMAIN_COLORS: Record<string, string> = {
  transactions: 'bg-blue-900/50 text-blue-300 border-blue-700/50',
  customers: 'bg-purple-900/50 text-purple-300 border-purple-700/50',
  accounts: 'bg-cyan-900/50 text-cyan-300 border-cyan-700/50',
  counterparties: 'bg-amber-900/50 text-amber-300 border-amber-700/50',
  sanctions: 'bg-red-900/50 text-red-300 border-red-700/50',
  alerts: 'bg-orange-900/50 text-orange-300 border-orange-700/50',
  reference: 'bg-slate-700/50 text-slate-300 border-slate-600/50',
}

function DatasetCard({ dataset, selected, onToggle }: { dataset: Dataset; selected: boolean; onToggle: () => void }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className={clsx(
      'border rounded-xl overflow-hidden transition-all',
      selected ? 'border-blue-600 bg-blue-950/30' : 'border-slate-800 bg-slate-900 hover:border-slate-700',
    )}>
      <div className="px-4 py-3 flex items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          className="mt-1 shrink-0 accent-blue-500"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-mono font-medium text-white">{dataset.name}</span>
            <span className={clsx('inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium border', DOMAIN_COLORS[dataset.domain])}>
              {DOMAIN_LABELS[dataset.domain]}
            </span>
            <span className="text-xs text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">{dataset.format}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{dataset.description}</p>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
            <span>{dataset.columns.length} columns</span>
            {dataset.rowCount && <span>{(dataset.rowCount / 1_000_000).toFixed(1)}M rows</span>}
            <span>owner: {dataset.owner}</span>
          </div>
        </div>
        <button
          onClick={() => setExpanded((e) => !e)}
          className="text-slate-500 hover:text-slate-300 transition-colors shrink-0"
        >
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>
      {expanded && (
        <div className="px-4 pb-3 border-t border-slate-800/50">
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {dataset.columns.map((col) => (
              <div key={col.name} className="text-xs bg-slate-800 rounded px-2 py-1">
                <span className="text-slate-300 font-mono">{col.name}</span>
                <span className="text-slate-600 ml-1">{col.type}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

interface Props {
  draft: JobDraft
  onChange: (patch: Partial<JobDraft>) => void
}

export function Step1Datasets({ draft, onChange }: Props) {
  const [search, setSearch] = useState('')

  const filtered = MOCK_DATASETS.filter((d) =>
    !search ||
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.description.toLowerCase().includes(search.toLowerCase()) ||
    DOMAIN_LABELS[d.domain].toLowerCase().includes(search.toLowerCase()),
  )

  function toggleDataset(id: string) {
    const current = new Set(draft.selectedDatasetIds)
    if (current.has(id)) current.delete(id)
    else current.add(id)
    onChange({ selectedDatasetIds: [...current] })
  }

  const selectedDatasets = MOCK_DATASETS.filter((d) => draft.selectedDatasetIds.includes(d.id))

  return (
    <div className="space-y-6">
      {/* Job info */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-white">Job Information</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Job Name <span className="text-red-400">*</span></label>
            <input
              type="text"
              value={draft.name}
              onChange={(e) => onChange({ name: e.target.value })}
              placeholder="e.g. Transaction Screening — Cross-border Filter"
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Description</label>
            <textarea
              rows={2}
              value={draft.description}
              onChange={(e) => onChange({ description: e.target.value })}
              placeholder="Briefly describe what this job does…"
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>
        </div>
      </div>

      {/* Dataset selection */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-semibold text-white">Input Datasets</h3>
            <p className="text-xs text-slate-500 mt-0.5">Select datasets from the catalog to use as input sources.</p>
          </div>
          {selectedDatasets.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap justify-end">
              {selectedDatasets.map((d) => (
                <span key={d.id} className="flex items-center gap-1 text-xs bg-blue-900/40 border border-blue-700/50 text-blue-300 px-2 py-0.5 rounded-full">
                  {d.name}
                  <button onClick={() => toggleDataset(d.id)} className="hover:text-white">
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="relative mb-3">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalog…"
            className="w-full pl-8 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {filtered.map((dataset) => (
            <DatasetCard
              key={dataset.id}
              dataset={dataset}
              selected={draft.selectedDatasetIds.includes(dataset.id)}
              onToggle={() => toggleDataset(dataset.id)}
            />
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-sm text-slate-500 py-8">No datasets match your search.</p>
          )}
        </div>
      </div>
    </div>
  )
}
