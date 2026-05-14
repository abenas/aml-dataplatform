import { clsx } from 'clsx'

type Variant = 'info' | 'warning' | 'error' | 'success' | 'neutral' | 'critical'

const VARIANTS: Record<Variant, string> = {
  info: 'bg-blue-900/50 text-blue-300 border-blue-700/50',
  warning: 'bg-amber-900/50 text-amber-300 border-amber-700/50',
  error: 'bg-red-900/50 text-red-300 border-red-700/50',
  success: 'bg-emerald-900/50 text-emerald-300 border-emerald-700/50',
  neutral: 'bg-slate-700/50 text-slate-300 border-slate-600/50',
  critical: 'bg-red-950 text-red-400 border-red-700',
}

interface BadgeProps {
  variant?: Variant
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = 'neutral', children, className }: BadgeProps) {
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border', VARIANTS[variant], className)}>
      {children}
    </span>
  )
}
