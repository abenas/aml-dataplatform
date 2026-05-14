import { useState } from 'react'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { clsx } from 'clsx'
import { MOCK_DATASETS } from '../../../services/mock/mock-catalog'
import {
  TRANSFORMATION_TYPE_LABELS,
  TRANSFORMATION_TYPE_DESCRIPTIONS,
} from '../../../schemas/pipeline.schema'
import type { Transformation, TransformationType, JobDraft } from '../../../schemas/pipeline.schema'

const TYPE_COLORS: Record<TransformationType, string> = {
  filter: 'text-blue-400 bg-blue-900/40 border-blue-700/50',
  join: 'text-purple-400 bg-purple-900/40 border-purple-700/50',
  aggregate: 'text-amber-400 bg-amber-900/40 border-amber-700/50',
  enrich: 'text-emerald-400 bg-emerald-900/40 border-emerald-700/50',
  deduplicate: 'text-cyan-400 bg-cyan-900/40 border-cyan-700/50',
  map: 'text-slate-300 bg-slate-700/40 border-slate-600/50',
}

const TRANSFORMATION_TYPES: TransformationType[] = ['filter', 'join', 'aggregate', 'enrich', 'deduplicate', 'map']

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-0000-0000-000000000000`
}

interface AddFormProps {
  availableDatasetIds: string[]
  onAdd: (t: Transformation) => void
  onCancel: () => void
}

function AddTransformationForm({ availableDatasetIds, onAdd, onCancel }: AddFormProps) {
  const [type, setType] = useState<TransformationType>('filter')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [sourceDatasets, setSourceDatasets] = useState<string[]>([])

  const availableDatasets = MOCK_DATASETS.filter((d) => availableDatasetIds.includes(d.id))

  function toggleSource(dsName: string) {
    setSourceDatasets((prev) =>
      prev.includes(dsName) ? prev.filter((s) => s !== dsName) : [...prev, dsName],
    )
  }

  function submit() {
    if (!name.trim()) return
    onAdd({ id: newId(), type, name: name.trim(), description: description.trim(), sourceDatasets })
  }

  return (
    <div className="bg-slate-800 border border-blue-700/50 rounded-xl p-5 space-y-4">
      <h4 className="text-sm font-semibold text-white">Add Transformation</h4>

      {/* Type selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {TRANSFORMATION_TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={clsx(
              'px-3 py-2 rounded-lg border text-xs font-medium text-left transition-all',
              type === t ? 'border-blue-500 bg-blue-900/30 text-white' : 'border-slate-700 text-slate-400 hover:border-slate-600',
            )}
          >
            <div className={clsx('inline-flex px-1.5 py-0.5 rounded border text-xs mb-1', TYPE_COLORS[t])}>
              {TRANSFORMATION_TYPE_LABELS[t]}
            </div>
            <div className="text-slate-500 text-xs leading-relaxed">{TRANSFORMATION_TYPE_DESCRIPTIONS[t]}</div>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-xs text-slate-400 mb-1.5">Name <span className="text-red-400">*</span></label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={`e.g. ${type === 'filter' ? 'Exclude zero-value transactions' : type === 'join' ? 'Enrich with customer master' : 'Daily aggregation by account'}`}
          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs text-slate-400 mb-1.5">Description</label>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what this transformation does…"
          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none transition-colors"
        />
      </div>

      {availableDatasets.length > 0 && (
        <div>
          <label className="block text-xs text-slate-400 mb-1.5">Source Datasets</label>
          <div className="flex flex-wrap gap-2">
            {availableDatasets.map((d) => (
              <button
                key={d.id}
                onClick={() => toggleSource(d.name)}
                className={clsx(
                  'px-2 py-1 rounded-lg border text-xs font-mono transition-all',
                  sourceDatasets.includes(d.name)
                    ? 'border-blue-500 bg-blue-900/30 text-blue-300'
                    : 'border-slate-700 text-slate-400 hover:border-slate-500',
                )}
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 pt-1">
        <button
          onClick={submit}
          disabled={!name.trim()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
        >
          Add
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

interface Props {
  draft: JobDraft
  onChange: (patch: Partial<JobDraft>) => void
}

export function Step2Transformations({ draft, onChange }: Props) {
  const [adding, setAdding] = useState(false)

  const selectedDatasets = MOCK_DATASETS.filter((d) => draft.selectedDatasetIds.includes(d.id))

  function addTransformation(t: Transformation) {
    onChange({ transformations: [...draft.transformations, t] })
    setAdding(false)
  }

  function removeTransformation(id: string) {
    onChange({ transformations: draft.transformations.filter((t) => t.id !== id) })
  }

  return (
    <div className="space-y-5">
      {/* Selected datasets context */}
      {selectedDatasets.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-3">
          <p className="text-xs text-slate-500 mb-2">Input datasets available for this pipeline:</p>
          <div className="flex flex-wrap gap-2">
            {selectedDatasets.map((d) => (
              <span key={d.id} className="text-xs font-mono text-blue-300 bg-blue-900/30 border border-blue-700/40 px-2 py-0.5 rounded">
                {d.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Transformations</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Define the sequence of operations applied to the input data. Order matters — transformations execute top to bottom.
          </p>
        </div>
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors shrink-0"
          >
            <Plus size={13} />
            Add
          </button>
        )}
      </div>

      {/* Transformation list */}
      {draft.transformations.length > 0 && (
        <div className="space-y-2">
          {draft.transformations.map((t, idx) => (
            <div key={t.id} className="flex items-start gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
              <div className="flex flex-col items-center gap-1 mt-0.5 text-slate-600 shrink-0">
                <GripVertical size={14} />
                <span className="text-xs font-mono">{idx + 1}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={clsx('inline-flex px-2 py-0.5 rounded border text-xs font-medium', TYPE_COLORS[t.type])}>
                    {TRANSFORMATION_TYPE_LABELS[t.type]}
                  </span>
                  <span className="text-sm font-medium text-white">{t.name}</span>
                </div>
                {t.description && (
                  <p className="text-xs text-slate-400 mt-0.5">{t.description}</p>
                )}
                {t.sourceDatasets.length > 0 && (
                  <div className="flex gap-1.5 mt-1.5 flex-wrap">
                    {t.sourceDatasets.map((s) => (
                      <span key={s} className="text-xs font-mono text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">{s}</span>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => removeTransformation(t.id)}
                className="text-slate-600 hover:text-red-400 transition-colors shrink-0"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add form */}
      {adding && (
        <AddTransformationForm
          availableDatasetIds={draft.selectedDatasetIds}
          onAdd={addTransformation}
          onCancel={() => setAdding(false)}
        />
      )}

      {draft.transformations.length === 0 && !adding && (
        <div className="py-12 border border-dashed border-slate-700 rounded-xl text-center">
          <p className="text-sm text-slate-500">No transformations added yet.</p>
          <p className="text-xs text-slate-600 mt-1">Transformations are optional — you can proceed without them.</p>
          <button
            onClick={() => setAdding(true)}
            className="mt-4 flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg transition-colors mx-auto"
          >
            <Plus size={13} />
            Add first transformation
          </button>
        </div>
      )}
    </div>
  )
}
