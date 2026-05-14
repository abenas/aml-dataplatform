import { formatDistanceToNow } from 'date-fns'
import { GitPullRequest, ShieldCheck, ArrowUpCircle, FileText, ClipboardCheck } from 'lucide-react'
import { Badge } from '../ui/Badge'
import { PROCESS_TYPE_LABELS } from '../../schemas/pending-process.schema'
import type { PendingProcess, ProcessType, ProcessPriority } from '../../schemas/pending-process.schema'

const TYPE_ICON: Record<ProcessType, React.ReactNode> = {
  code_review: <GitPullRequest size={15} className="text-blue-400" />,
  access_approval: <ShieldCheck size={15} className="text-amber-400" />,
  environment_promotion: <ArrowUpCircle size={15} className="text-emerald-400" />,
  policy_review: <FileText size={15} className="text-purple-400" />,
  data_contract_approval: <ClipboardCheck size={15} className="text-cyan-400" />,
}

const PRIORITY_BADGE: Record<ProcessPriority, 'neutral' | 'info' | 'warning' | 'critical'> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  critical: 'critical',
}

interface Props {
  processes: PendingProcess[]
}

export function PendingProcesses({ processes }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Pending Processes</h2>
        <span className="px-2 py-0.5 rounded-full bg-red-900/60 text-red-300 text-xs font-medium">
          {processes.length} awaiting
        </span>
      </div>
      <ul className="divide-y divide-slate-800">
        {processes.map((process) => (
          <li key={process.id} className="px-5 py-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">{TYPE_ICON[process.type]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <Badge variant="neutral">{PROCESS_TYPE_LABELS[process.type]}</Badge>
                  <Badge variant={PRIORITY_BADGE[process.priority]}>{process.priority}</Badge>
                </div>
                <p className="text-sm font-medium text-white leading-snug">{process.title}</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{process.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                  <span>by {process.requestedBy}</span>
                  <span>&middot;</span>
                  <span>{formatDistanceToNow(new Date(process.requestedAt), { addSuffix: true })}</span>
                  {process.dueAt && (
                    <>
                      <span>&middot;</span>
                      <span className="text-amber-400">due {formatDistanceToNow(new Date(process.dueAt), { addSuffix: true })}</span>
                    </>
                  )}
                </div>
              </div>
              <button className="shrink-0 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors">
                Review
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
