import { formatDistanceToNow } from 'date-fns'
import { Info, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import { Badge } from '../ui/Badge'
import type { GlobalEvent, EventSeverity } from '../../schemas/event.schema'

const SEVERITY_ICON: Record<EventSeverity, React.ReactNode> = {
  info: <Info size={14} className="text-blue-400" />,
  warning: <AlertTriangle size={14} className="text-amber-400" />,
  success: <CheckCircle2 size={14} className="text-emerald-400" />,
  error: <XCircle size={14} className="text-red-400" />,
}

const SEVERITY_BADGE: Record<EventSeverity, 'info' | 'warning' | 'success' | 'error'> = {
  info: 'info',
  warning: 'warning',
  success: 'success',
  error: 'error',
}

interface Props {
  events: GlobalEvent[]
}

export function GlobalEvents({ events }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Global Platform Events</h2>
        <span className="text-xs text-slate-500">{events.length} recent</span>
      </div>
      <ul className="divide-y divide-slate-800">
        {events.map((event) => (
          <li key={event.id} className="px-5 py-4 flex items-start gap-3">
            <div className="mt-0.5 shrink-0">{SEVERITY_ICON[event.severity]}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-white">{event.title}</span>
                <Badge variant={SEVERITY_BADGE[event.severity]}>{event.severity}</Badge>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{event.description}</p>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                <span>{event.source}</span>
                <span>&middot;</span>
                <span>{formatDistanceToNow(new Date(event.occurredAt), { addSuffix: true })}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
