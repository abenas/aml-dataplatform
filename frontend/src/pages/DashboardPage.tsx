import { useMemo } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { GlobalEvents } from '../components/dashboard/GlobalEvents'
import { PipelineEvents } from '../components/dashboard/PipelineEvents'
import { PendingProcesses } from '../components/dashboard/PendingProcesses'
import { MetricsSummary, MetricsTable } from '../components/dashboard/MetricsPanel'
import { FeatureTree } from '../components/dashboard/FeatureTree'
import { useAuth } from '../hooks/useAuth'
import { useAccountFilter, ALL_ACCOUNTS_ID } from '../hooks/useAccountFilter'
import {
  MOCK_GLOBAL_EVENTS,
  MOCK_PIPELINE_EVENTS,
  MOCK_PENDING_PROCESSES,
  MOCK_PIPELINE_METRICS,
  MOCK_AWS_ACCOUNTS,
} from '../services/mock/mock-data'
import type { PlatformMetricsSummary } from '../schemas/metrics.schema'

export function DashboardPage() {
  const { session } = useAuth()
  const { selectedAccountId, selectedAccount } = useAccountFilter()

  const isFiltered = selectedAccountId !== ALL_ACCOUNTS_ID

  const filteredMetrics = useMemo(
    () => isFiltered
      ? MOCK_PIPELINE_METRICS.filter((m) => m.awsAccountId === selectedAccountId)
      : MOCK_PIPELINE_METRICS,
    [isFiltered, selectedAccountId],
  )

  const filteredPipelineEvents = useMemo(
    () => isFiltered
      ? MOCK_PIPELINE_EVENTS.filter((e) => e.awsAccountId === selectedAccountId)
      : MOCK_PIPELINE_EVENTS,
    [isFiltered, selectedAccountId],
  )

  const filteredProcesses = useMemo(
    () => {
      if (!isFiltered) return MOCK_PENDING_PROCESSES
      const accountPipelineIds = new Set(filteredMetrics.map((m) => m.pipelineId))
      return MOCK_PENDING_PROCESSES.filter(
        (p) => !p.pipelineId || accountPipelineIds.has(p.pipelineId),
      )
    },
    [isFiltered, filteredMetrics],
  )

  const summary: PlatformMetricsSummary = useMemo(() => ({
    totalPipelines: filteredMetrics.length,
    runningPipelines: filteredMetrics.filter((m) => m.status === 'running').length,
    failedPipelines: filteredMetrics.filter((m) => m.status === 'failed').length,
    successRate: filteredMetrics.length
      ? Math.round(filteredMetrics.reduce((acc, m) => acc + m.successRate, 0) / filteredMetrics.length * 10) / 10
      : 0,
    pendingProcesses: filteredProcesses.length,
  }), [filteredMetrics, filteredProcesses])

  const userName = session?.user.name.split(' ')[0]
  const scopeLabel = selectedAccount
    ? `${selectedAccount.alias} (${selectedAccount.id})`
    : 'all accounts'

  return (
    <AppLayout>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-white">
            Welcome back, {userName}
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Showing data for{' '}
            <span className={selectedAccount ? 'text-blue-400 font-medium' : 'text-slate-300'}>
              {scopeLabel}
            </span>
            .
          </p>
        </div>
        {isFiltered && selectedAccount && (
          <div className="flex items-center gap-2 px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-400">
            <span className={selectedAccount.type === 'producer' ? 'text-emerald-400' : 'text-blue-400'}>
              {selectedAccount.type === 'producer' ? '● Producer' : '● Consumer'}
            </span>
            <span className="text-slate-600">|</span>
            <span>{selectedAccount.region}</span>
          </div>
        )}
      </div>

      {/* Summary metrics */}
      <MetricsSummary summary={summary} />

      {/* Main grid */}
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="xl:col-span-2 space-y-6">
          <PendingProcesses processes={filteredProcesses} />
          <MetricsTable metrics={filteredMetrics} accounts={MOCK_AWS_ACCOUNTS} />
          <PipelineEvents events={filteredPipelineEvents} accounts={MOCK_AWS_ACCOUNTS} />
          <GlobalEvents events={MOCK_GLOBAL_EVENTS} />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <FeatureTree />
        </div>
      </div>
    </AppLayout>
  )
}
