import { Database, Layers, BookOpen, Server, ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { MOCK_DATASETS, MOCK_BUSINESS_RULES } from '../../../services/mock/mock-catalog'
import { TRANSFORMATION_TYPE_LABELS } from '../../../schemas/pipeline.schema'
import { CATEGORY_LABELS } from '../../../schemas/business-rule.schema'
import type { JobDraft } from '../../../schemas/pipeline.schema'
import type { WizardStep } from './WizardProgress'

const TYPE_COLORS: Record<string, string> = {
  filter: 'text-blue-400',
  join: 'text-purple-400',
  aggregate: 'text-amber-400',
  enrich: 'text-emerald-400',
  deduplicate: 'text-cyan-400',
  map: 'text-slate-300',
}

interface SectionProps {
  icon: React.ElementType
  title: string
  step: WizardStep
  onEdit: () => void
  children: React.ReactNode
}

function Section({ icon: Icon, title, step, onEdit, children }: SectionProps) {
  if (step >= 4) return null
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={15} className="text-slate-400" />
          <span className="text-sm font-semibold text-white">{title}</span>
        </div>
        <button
          onClick={onEdit}
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          Edit
        </button>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  )
}

interface Props {
  draft: JobDraft
  onNavigate: (step: WizardStep) => void
}

export function StepSummary({ draft, onNavigate }: Props) {
  const selectedDatasets = MOCK_DATASETS.filter((d) => draft.selectedDatasetIds.includes(d.id))
  const selectedRules = MOCK_BUSINESS_RULES.filter((r) => draft.selectedRuleIds.includes(r.id))

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-white">Review your job</h3>
        <p className="text-xs text-slate-500 mt-0.5">Everything looks right? Confirm to add this job to the project.</p>
      </div>

      {/* Job info */}
      <Section icon={Server} title="Job Information" step={1} onEdit={() => onNavigate(1)}>
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-slate-500 text-xs">Name</span>
            <div className="text-white font-medium mt-0.5">{draft.name || '—'}</div>
          </div>
          {draft.description && (
            <div>
              <span className="text-slate-500 text-xs">Description</span>
              <div className="text-slate-300 mt-0.5">{draft.description}</div>
            </div>
          )}
        </div>
      </Section>

      {/* Datasets */}
      <Section icon={Database} title={`Input Datasets (${selectedDatasets.length})`} step={1} onEdit={() => onNavigate(1)}>
        {selectedDatasets.length === 0 ? (
          <p className="text-sm text-slate-500">No datasets selected.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedDatasets.map((d) => (
              <span key={d.id} className="text-xs font-mono text-blue-300 bg-blue-900/30 border border-blue-700/40 px-2 py-0.5 rounded">
                {d.name}
              </span>
            ))}
          </div>
        )}
      </Section>

      {/* Transformations */}
      <Section icon={Layers} title={`Transformations (${draft.transformations.length})`} step={2} onEdit={() => onNavigate(2)}>
        {draft.transformations.length === 0 ? (
          <p className="text-sm text-slate-500">No transformations defined.</p>
        ) : (
          <div className="space-y-2">
            {draft.transformations.map((t, idx) => (
              <div key={t.id} className="flex items-start gap-2 text-xs">
                <span className="text-slate-600 font-mono mt-0.5 w-4 shrink-0">{idx + 1}</span>
                <span className={clsx('font-medium shrink-0', TYPE_COLORS[t.type])}>
                  [{TRANSFORMATION_TYPE_LABELS[t.type]}]
                </span>
                <div>
                  <span className="text-white">{t.name}</span>
                  {t.description && <p className="text-slate-500 mt-0.5">{t.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Business Rules */}
      <Section icon={BookOpen} title={`Business Rules (${selectedRules.length})`} step={3} onEdit={() => onNavigate(3)}>
        {selectedRules.length === 0 ? (
          <p className="text-sm text-slate-500">No rules selected.</p>
        ) : (
          <div className="space-y-1.5">
            {selectedRules.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-xs">
                <span className="text-slate-600 font-mono">{r.id}</span>
                <ArrowRight size={10} className="text-slate-700 shrink-0" />
                <span className="text-white">{r.name}</span>
                <span className="text-slate-500 text-xs">({CATEGORY_LABELS[r.category]})</span>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  )
}
