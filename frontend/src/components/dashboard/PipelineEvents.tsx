import { formatDistanceToNow } from 'date-fns'
import { Info, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import type { PipelineEvent, EventSeverity } from '../../schemas/event.schema'
import type { AwsAccount } from '../../schemas/aws-account.schema'

const SEVERITY_ICON: Record<EventSeverity, React.ReactNode> = {
  info: <Info size={14} className="text-blue-400" />,
  warning: <AlertTriangle size={14} className="text-amber-400" />,
  success: <CheckCircle2 size={14} className="text-emerald-400" />,
  error: <XCircle size={14} className="text-red-400" />,
}

interface Props {
  events: PipelineEvent[]
  accounts: AwsAccount[]
}

export function PipelineEvents({ events, accounts }: Props) {
  const accountMap = new Map(accounts.map((a) => [a.id, a]))

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Monitored Pipeline Events</h2>
        <span className="text-xs text-slate-500">{events.length} recent</span>
      </div>
      <ul className="divide-y divide-slate-800">
        {events.map((event) => {
          const account = accountMap.get(event.awsAccountId)
          return (
            <li key={event.id} className="px-5 py-4 flex items-start gap-3">
              <div className="mt-0.5 shrink-0">{SEVERITY_ICON[event.severity]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono text-blue-400 truncate max-w-[160px]">{event.pipelineName}</span>
                </div>
                <p className="text-sm text-white mt-0.5">{event.title}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                  <span>{formatDistanceToNow(new Date(event.occurredAt), { addSuffix: true })}</span>
                  {account && (
                    <>
                      <span>&middot;</span>
                      <span className="font-mono text-slate-600" title={event.awsAccountId}>
                        {account.alias}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
