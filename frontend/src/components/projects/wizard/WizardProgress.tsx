import { Check } from 'lucide-react'
import { clsx } from 'clsx'

export type WizardStep = 1 | 2 | 3 | 4 | 5

const STEPS: { id: WizardStep; label: string }[] = [
  { id: 1, label: 'Datasets' },
  { id: 2, label: 'Transformations' },
  { id: 3, label: 'Business Rules' },
  { id: 4, label: 'Summary' },
  { id: 5, label: 'Done' },
]

interface Props {
  current: WizardStep
  onNavigate?: (step: WizardStep) => void
}

export function WizardProgress({ current, onNavigate }: Props) {
  return (
    <div className="flex items-center gap-0">
      {STEPS.map((step, idx) => {
        const done = current > step.id
        const active = current === step.id
        const canNavigate = done && onNavigate && step.id < 4

        return (
          <div key={step.id} className="flex items-center">
            {/* Step circle */}
            <button
              onClick={() => canNavigate && onNavigate(step.id)}
              disabled={!canNavigate}
              className={clsx(
                'flex items-center gap-2 px-1 disabled:cursor-default',
                canNavigate && 'cursor-pointer',
              )}
            >
              <div className={clsx(
                'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors shrink-0',
                done ? 'bg-blue-600 text-white' : active ? 'bg-blue-600/30 border-2 border-blue-500 text-blue-300' : 'bg-slate-800 text-slate-500 border border-slate-700',
              )}>
                {done ? <Check size={13} /> : step.id}
              </div>
              <span className={clsx(
                'text-xs font-medium hidden sm:block',
                active ? 'text-white' : done ? 'text-blue-400' : 'text-slate-500',
              )}>
                {step.label}
              </span>
            </button>

            {/* Connector */}
            {idx < STEPS.length - 1 && (
              <div className={clsx(
                'h-px w-8 sm:w-12 mx-1 transition-colors',
                current > step.id ? 'bg-blue-600' : 'bg-slate-700',
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
