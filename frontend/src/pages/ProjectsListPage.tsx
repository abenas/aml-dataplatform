import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, Search, ExternalLink } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { useLiveQuery } from 'dexie-react-hooks'
import { AppLayout } from '../components/layout/AppLayout'
import { Badge } from '../components/ui/Badge'
import { useAccountFilter, ALL_ACCOUNTS_ID } from '../hooks/useAccountFilter'
import { db } from '../services/db'
import type { Project } from '../schemas/project.schema'
import type { PipelineStatus } from '../schemas/metrics.schema'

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
  return <span className={`inline-block w-2 h-2 rounded-full shrink-0 ${colors[status]}`} />
}

interface ProjectRowProps {
  project: Project
  accountAlias: string | undefined
}

function ProjectRow({ project, accountAlias }: ProjectRowProps) {
  const navigate = useNavigate()
  return (
    <tr
      className="hover:bg-slate-800/40 transition-colors cursor-pointer"
      onClick={() => navigate(`/projects/${project.id}`)}
    >
      <td className="px-5 py-4">
        <div>
          <div className="text-sm font-medium text-white">{project.name}</div>
          <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{project.description}</div>
        </div>
      </td>
      <td className="px-3 py-4">
        <div className="flex items-center gap-1.5">
          <StatusDot status={project.status} />
          <Badge variant={STATUS_BADGE[project.status]}>{project.status}</Badge>
        </div>
      </td>
      <td className="px-3 py-4">
        <div className="text-xs">
          <div className="text-slate-300 font-medium">{accountAlias ?? project.awsAccountId}</div>
          <div className="text-slate-600 font-mono">{project.awsAccountId}</div>
        </div>
      </td>
      <td className="px-3 py-4 text-xs text-center text-slate-400 tabular-nums">
        {project.jobCount}
      </td>
      <td className="px-3 py-4 text-xs text-right text-slate-400">
        {project.lastRunAt
          ? formatDistanceToNow(new Date(project.lastRunAt), { addSuffix: true })
          : '—'}
      </td>
      <td className="px-3 py-4 text-xs text-right">
        {project.successRate > 0 ? (
          <span className={project.successRate >= 95 ? 'text-emerald-400' : project.successRate >= 80 ? 'text-amber-400' : 'text-red-400'}>
            {project.successRate}%
          </span>
        ) : (
          <span className="text-slate-600">—</span>
        )}
      </td>
      <td className="px-3 py-4 text-xs text-slate-500">
        {project.createdBy}
      </td>
      <td className="px-5 py-4">
        <button
          onClick={(e) => { e.stopPropagation(); navigate(`/projects/${project.id}`) }}
          className="text-slate-500 hover:text-blue-400 transition-colors"
          title="Open project"
        >
          <ExternalLink size={14} />
        </button>
      </td>
    </tr>
  )
}

const STATUS_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'all', label: 'All statuses' },
  { value: 'running', label: 'Running' },
  { value: 'success', label: 'Success' },
  { value: 'failed', label: 'Failed' },
  { value: 'pending', label: 'Pending' },
]

export function ProjectsListPage() {
  const navigate = useNavigate()
  const { selectedAccountId, accounts } = useAccountFilter()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const accountMap = useMemo(
    () => new Map(accounts.map((a) => [a.id, a])),
    [accounts],
  )

  const allProjects = useLiveQuery(
    () => db.projects.orderBy('createdAt').reverse().toArray(),
    [],
  ) ?? []

  const filtered = useMemo(() => {
    return allProjects.filter((p) => {
      if (selectedAccountId !== ALL_ACCOUNTS_ID && p.awsAccountId !== selectedAccountId) return false
      if (statusFilter !== 'all' && p.status !== statusFilter) return false
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
          !p.description.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [allProjects, selectedAccountId, statusFilter, search])

  return (
    <AppLayout>
      <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-white">Projects</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {filtered.length} project{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <button
          onClick={() => navigate('/projects/new')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <PlusCircle size={16} />
          New Project
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search projects…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
        >
          {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500">
                <th className="px-5 py-3 text-left font-medium">Project</th>
                <th className="px-3 py-3 text-left font-medium">Status</th>
                <th className="px-3 py-3 text-left font-medium">AWS Account</th>
                <th className="px-3 py-3 text-center font-medium">Jobs</th>
                <th className="px-3 py-3 text-right font-medium">Last Run</th>
                <th className="px-3 py-3 text-right font-medium">Success %</th>
                <th className="px-3 py-3 text-left font-medium">Created by</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((p) => (
                <ProjectRow
                  key={p.id}
                  project={p}
                  accountAlias={accountMap.get(p.awsAccountId)?.alias}
                />
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-slate-500">
              <p className="text-sm">No projects match the current filters.</p>
              <button
                onClick={() => navigate('/projects/new')}
                className="mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Create your first project →
              </button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
