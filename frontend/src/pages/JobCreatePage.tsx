import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Search, CheckCircle2, Plus, List } from 'lucide-react'
import { clsx } from 'clsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { AppLayout } from '../components/layout/AppLayout'
import { PipelineGraph } from '../components/jobs/PipelineGraph'
import { db } from '../services/db'
import { ROLE_LABELS as _ROLE_LABELS } from '../schemas/user.schema'
import { DOMAIN_LABELS } from '../schemas/dataset.schema'
import { CATEGORY_LABELS } from '../schemas/business-rule.schema'
import { PYTHON_CODE_TEMPLATE } from '../schemas/job.schema'
import type { SparkJobDraft, SparkJob } from '../schemas/job.schema'
import type { Dataset } from '../schemas/dataset.schema'
import type { BusinessRule } from '../schemas/business-rule.schema'

const INITIAL_DRAFT: SparkJobDraft = {
  name: '',
  description: '',
  pythonCode: PYTHON_CODE_TEMPLATE,
  selectedDatasetIds: [],
  selectedRuleIds: [],
}

function DatasetPicker({ datasets, selected, onChange }: {
  datasets: Dataset[]
  selected: string[]
  onChange: (ids: string[]) => void
}) {
  const [search, setSearch] = useState('')
  const filtered = datasets.filter((d) =>
    !search ||
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    DOMAIN_LABELS[d.domain].toLowerCase().includes(search.toLowerCase()),
  )
  function toggle(id: string) {
    const s = new Set(selected)
    s.has(id) ? s.delete(id) : s.add(id)
    onChange([...s])
  }
  return (
    <div className="space-y-2">
      <div className="relative">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search datasets…"
          className="w-full pl-8 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>
      <div className="max-h-48 overflow-y-auto space-y-1 pr-0.5">
        {filtered.map((d) => {
          const isSelected = selected.includes(d.id)
          return (
            <button
              key={d.id}
              onClick={() => toggle(d.id)}
              className={clsx(
                'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left transition-all',
                isSelected ? 'border-blue-600 bg-blue-950/30' : 'border-slate-800 bg-slate-900 hover:border-slate-700',
              )}
            >
              <input type="checkbox" checked={isSelected} readOnly className="shrink-0 accent-blue-500" />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-mono font-medium text-white truncate">{d.name}</div>
                <div className="text-xs text-slate-500 truncate">{DOMAIN_LABELS[d.domain]} · {d.format}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function RulePicker({ rules, selected, onChange }: {
  rules: BusinessRule[]
  selected: string[]
  onChange: (ids: string[]) => void
}) {
  const [search, setSearch] = useState('')
  const filtered = rules.filter((r) =>
    !search ||
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.id.toLowerCase().includes(search.toLowerCase()),
  )
  function toggle(id: string) {
    const s = new Set(selected)
    s.has(id) ? s.delete(id) : s.add(id)
    onChange([...s])
  }
  return (
    <div className="space-y-2">
      <div className="relative">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search rules…"
          className="w-full pl-8 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>
      <div className="max-h-48 overflow-y-auto space-y-1 pr-0.5">
        {filtered.map((r) => {
          const isSelected = selected.includes(r.id)
          return (
            <button
              key={r.id}
              onClick={() => toggle(r.id)}
              className={clsx(
                'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left transition-all',
                isSelected ? 'border-blue-600 bg-blue-950/30' : 'border-slate-800 bg-slate-900 hover:border-slate-700',
              )}
            >
              <input type="checkbox" checked={isSelected} readOnly className="shrink-0 accent-blue-500" />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-mono text-slate-400">{r.id}</span>
                <div className="text-xs font-medium text-white truncate">{r.name}</div>
                <div className="text-xs text-slate-500">{CATEGORY_LABELS[r.category]} · {r.severity}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function JobCreatePage() {
  const navigate = useNavigate()
  const { projectId = '' } = useParams<{ projectId: string }>()

  const project = useLiveQuery(() => db.projects.get(projectId), [projectId])
  const jobs = useLiveQuery(
    () => db.jobs.where('projectId').equals(projectId).sortBy('createdAt'),
    [projectId],
  ) ?? []
  const datasets = useLiveQuery(() => db.datasets.toArray()) ?? []
  const rules = useLiveQuery(() => db.businessRules.toArray()) ?? []

  const [draft, setDraft] = useState<SparkJobDraft>(INITIAL_DRAFT)
  const [lastSaved, setLastSaved] = useState<string | null>(null)

  function patch(fields: Partial<SparkJobDraft>) {
    setDraft((prev) => ({ ...prev, ...fields }))
  }

  async function handleSave() {
    if (!draft.name.trim()) return
    const job: SparkJob = {
      ...draft,
      id: crypto.randomUUID(),
      projectId,
      createdAt: new Date().toISOString(),
    }
    await db.jobs.add(job)
    await db.projects.update(projectId, { jobCount: jobs.length + 1, updatedAt: new Date().toISOString() })
    setLastSaved(draft.name)
    setDraft(INITIAL_DRAFT)
  }

  const canSave = draft.name.trim().length > 0
  const projectName = project?.name ?? '…'

  return (
    <AppLayout showAccountSelector={false}>
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-sm">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Projects</span>
        </button>
        <span className="text-slate-600">/</span>
        <span className="text-slate-400 truncate max-w-xs">{projectName}</span>
        <span className="text-slate-600">/</span>
        <span className="text-white font-medium">Add Job</span>
      </div>

      {/* Split layout */}
      <div className="flex gap-5 min-h-[calc(100vh-160px)]">

        {/* Left — pipeline graph */}
        <aside className="w-64 xl:w-72 shrink-0">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden sticky top-0">
            <div className="px-4 py-3 border-b border-slate-800">
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Pipeline Flow</h2>
            </div>
            <div className="overflow-y-auto max-h-[calc(100vh-220px)]">
              <PipelineGraph projectName={projectName} jobs={jobs} datasets={datasets} />
            </div>
          </div>
        </aside>

        {/* Right — form */}
        <div className="flex-1 min-w-0 space-y-4">
          {lastSaved && (
            <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-900/30 border border-emerald-700/50 rounded-xl text-sm text-emerald-300">
              <CheckCircle2 size={15} />
              <span><span className="font-medium">{lastSaved}</span> saved — fill in the form to add another job.</span>
            </div>
          )}

          {/* Job info */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">
              Job {jobs.length + 1} — Info
            </h3>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">
                Job Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => patch({ name: e.target.value })}
                placeholder="e.g. Transaction Filter"
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Description</label>
              <textarea
                rows={2}
                value={draft.description}
                onChange={(e) => patch({ description: e.target.value })}
                placeholder="Briefly describe what this job does…"
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Python code */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">PySpark Code</h3>
              <span className="text-xs text-slate-500 font-mono">.py</span>
            </div>
            <textarea
              rows={18}
              value={draft.pythonCode}
              onChange={(e) => patch({ pythonCode: e.target.value })}
              spellCheck={false}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-sm font-mono text-emerald-300 placeholder-slate-600 focus:outline-none focus:border-blue-600 transition-colors resize-y leading-relaxed"
              placeholder="# Your PySpark code here…"
            />
          </div>

          {/* Input datasets */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Input Datasets</h3>
              {draft.selectedDatasetIds.length > 0 && (
                <span className="text-xs text-blue-400">{draft.selectedDatasetIds.length} selected</span>
              )}
            </div>
            <DatasetPicker
              datasets={datasets}
              selected={draft.selectedDatasetIds}
              onChange={(ids) => patch({ selectedDatasetIds: ids })}
            />
          </div>

          {/* Business rules */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Business Rules</h3>
              {draft.selectedRuleIds.length > 0 && (
                <span className="text-xs text-blue-400">{draft.selectedRuleIds.length} selected</span>
              )}
            </div>
            <RulePicker
              rules={rules}
              selected={draft.selectedRuleIds}
              onChange={(ids) => patch({ selectedRuleIds: ids })}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-3 pb-6">
            <button
              onClick={() => navigate('/projects')}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors"
            >
              <List size={15} />
              {jobs.length > 0 ? 'Done — Back to Projects' : 'Cancel'}
            </button>
            <button
              onClick={handleSave}
              disabled={!canSave}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
            >
              <Plus size={15} />
              Save Job
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
