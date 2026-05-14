import { formatDistanceToNow } from 'date-fns'
import { Badge } from '../ui/Badge'
import type { PipelineMetrics, PipelineStatus, PlatformMetricsSummary } from '../../schemas/metrics.schema'
import type { AwsAccount } from '../../schemas/aws-account.schema'

const STATUS_BADGE: Record<PipelineStatus, 'success' | 'error' | 'info' | 'warning' | 'neutral'> = {
  running: 'info',
  success: 'success',
  failed: 'error',
  pending: 'neutral',
  paused: 'warning',
}

function StatusDot({ status }: { status: PipelineStatus }) {
  const colors: Record<PipelineStatus, string> = {
    running: 'bg-blue-400 animate-pulse',
    success: 'bg-emerald-400',
    failed: 'bg-red-400',
    pending: 'bg-slate-400',
    paused: 'bg-amber-400',
  }
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[status]}`} />
}

function formatDuration(seconds: number | null): string {
  if (seconds === null) return '—'
  if (seconds < 60) return `${seconds}s`
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

function formatRecords(count: number | null): string {
  if (count === null) return '—'
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`
  if (count >= 1_000) return `${(count / 1_000).toFixed(0)}K`
  return count.toString()
}

interface SummaryProps {
  summary: PlatformMetricsSummary
}

export function MetricsSummary({ summary }: SummaryProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[
        { label: 'Total Pipelines', value: summary.totalPipelines, color: 'text-white' },
        { label: 'Running', value: summary.runningPipelines, color: 'text-blue-400' },
        { label: 'Failed', value: summary.failedPipelines, color: summary.failedPipelines > 0 ? 'text-red-400' : 'text-white' },
        { label: 'Success Rate', value: `${summary.successRate}%`, color: 'text-emerald-400' },
      ].map(({ label, value, color }) => (
        <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-4">
          <div className={`text-2xl font-bold ${color}`}>{value}</div>
          <div className="text-xs text-slate-400 mt-1">{label}</div>
        </div>
      ))}
    </div>
  )
}

interface TableProps {
  metrics: PipelineMetrics[]
  accounts: AwsAccount[]
}

export function MetricsTable({ metrics, accounts }: TableProps) {
  const accountMap = new Map(accounts.map((a) => [a.id, a]))

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl">
      <div className="px-5 py-4 border-b border-slate-800">
        <h2 className="text-sm font-semibold text-white">Pipeline Metrics</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500">
              <th className="px-5 py-3 text-left font-medium">Pipeline</th>
              <th className="px-3 py-3 text-left font-medium">Status</th>
              <th className="px-3 py-3 text-left font-medium">AWS Account</th>
              <th className="px-3 py-3 text-right font-medium">Duration</th>
              <th className="px-3 py-3 text-right font-medium">Records</th>
              <th className="px-3 py-3 text-right font-medium">Success %</th>
              <th className="px-5 py-3 text-right font-medium">Last Run</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {metrics.map((m) => {
              const account = accountMap.get(m.awsAccountId)
              return (
              <tr key={m.pipelineId} className="hover:bg-slate-800/40 transition-colors">
                <td className="px-5 py-3">
                  <span className="font-mono text-blue-400 text-xs">{m.pipelineName}</span>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1.5">
                    <StatusDot status={m.status} />
                    <Badge variant={STATUS_BADGE[m.status]}>{m.status}</Badge>
                  </div>
                </td>
                <td className="px-3 py-3">
                  {account ? (
                    <div>
                      <div className="text-slate-300 font-medium">{account.alias}</div>
                      <div className="text-slate-600 font-mono">{m.awsAccountId}</div>
                    </div>
                  ) : (
                    <span className="text-slate-600 font-mono">{m.awsAccountId}</span>
                  )}
                </td>
                <td className="px-3 py-3 text-right text-slate-300">{formatDuration(m.lastRunDuration)}</td>
                <td className="px-3 py-3 text-right text-slate-300">{formatRecords(m.recordsProcessed)}</td>
                <td className="px-3 py-3 text-right">
                  <span className={m.successRate >= 95 ? 'text-emerald-400' : m.successRate >= 80 ? 'text-amber-400' : 'text-red-400'}>
                    {m.successRate}%
                  </span>
                </td>
                <td className="px-5 py-3 text-right text-slate-500">
                  {m.lastRunAt ? formatDistanceToNow(new Date(m.lastRunAt), { addSuffix: true }) : '—'}
                </td>
              </tr>
            )})}

          </tbody>
        </table>
      </div>
    </div>
  )
}
