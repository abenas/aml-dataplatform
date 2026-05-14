import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Loader2, List, PlusCircle, Cpu } from 'lucide-react'
import { AppLayout } from '../components/layout/AppLayout'
import { useAuth } from '../hooks/useAuth'
import { MOCK_AWS_ACCOUNTS } from '../services/mock/mock-data'
import { db } from '../services/db'
import type { ProjectDraft } from '../schemas/project.schema'
import type { Project } from '../schemas/project.schema'

const CONSUMER_ACCOUNTS = MOCK_AWS_ACCOUNTS.filter((a) => a.type === 'consumer')

const INITIAL_DRAFT: ProjectDraft = {
  name: '',
  description: '',
  awsAccountId: '',
}

type PageState = 'form' | 'creating' | 'done'

function isValid(draft: ProjectDraft): boolean {
  return draft.name.trim().length > 0 && draft.awsAccountId.length > 0
}

export function ProjectCreatePage() {
  const navigate = useNavigate()
  const { session } = useAuth()
  const [draft, setDraft] = useState<ProjectDraft>(INITIAL_DRAFT)
  const [pageState, setPageState] = useState<PageState>('form')
  const [createdProjectId, setCreatedProjectId] = useState<string | null>(null)

  function patch(fields: Partial<ProjectDraft>) {
    setDraft((prev) => ({ ...prev, ...fields }))
  }

  async function handleCreate() {
    setPageState('creating')
    const id = crypto.randomUUID()
    const now = new Date().toISOString()
    const project: Project = {
      id,
      name: draft.name.trim(),
      description: draft.description.trim(),
      awsAccountId: draft.awsAccountId,
      status: 'pending',
      jobCount: 0,
      createdBy: session?.user.name ?? 'Unknown',
      createdAt: now,
      updatedAt: now,
      lastRunAt: null,
      successRate: 0,
    }
    await db.projects.add(project)
    setCreatedProjectId(id)
    setPageState('done')
  }

  const selectedAccount = CONSUMER_ACCOUNTS.find((a) => a.id === draft.awsAccountId)

  return (
    <AppLayout showAccountSelector={false}>
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => navigate('/projects')}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white">New Project</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Projects orchestrate your AML pipeline jobs. Define a name, description, and the AWS account where jobs will run.
          </p>
        </div>
      </div>

      {pageState === 'form' && (
        <div className="max-w-xl space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Project Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => patch({ name: e.target.value })}
                placeholder="e.g. AML-TXN-004 Cross-border Monitoring"
                className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => patch({ description: e.target.value })}
                placeholder="What does this project detect or process?"
                className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                AWS Account <span className="text-red-400">*</span>
              </label>
              <select
                value={draft.awsAccountId}
                onChange={(e) => patch({ awsAccountId: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="">Select a consumer account…</option>
                {CONSUMER_ACCOUNTS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.alias} — {a.id}
                  </option>
                ))}
              </select>

              {selectedAccount && (
                <div className="mt-2 flex items-center gap-3 text-xs text-slate-500 px-1">
                  <span className="text-blue-400">Consumer (Lab)</span>
                  <span>·</span>
                  <span>{selectedAccount.region}</span>
                </div>
              )}

              <p className="mt-2 text-xs text-slate-600 px-1">
                Only consumer accounts are available for project creation. Producer accounts are managed exclusively by the platform.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/projects')}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={!isValid(draft)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
            >
              Create Project
            </button>
          </div>
        </div>
      )}

      {pageState === 'creating' && (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <Loader2 size={40} className="text-blue-400 animate-spin mb-4" />
          <p className="text-white font-medium">Creating project…</p>
          <p className="text-slate-500 text-sm mt-1">Registering project on {selectedAccount?.alias}…</p>
        </div>
      )}

      {pageState === 'done' && (
        <div className="flex flex-col items-center justify-center py-28 text-center">
          <CheckCircle2 size={48} className="text-emerald-400 mb-4" />
          <h2 className="text-xl font-bold text-white mb-1">Project created</h2>
          <p className="text-slate-400 text-sm mb-2">
            <span className="text-white font-medium">{draft.name}</span> is registered on{' '}
            <span className="text-blue-400">{selectedAccount?.alias}</span>.
          </p>
          <p className="text-xs text-slate-600 mb-8">
            Add jobs to this project to define datasets, transformations and business rules.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <button
              onClick={() => navigate('/projects')}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors"
            >
              <List size={15} />
              All projects
            </button>
            <button
              disabled={!createdProjectId}
              onClick={() => navigate(`/projects/${createdProjectId}/jobs/new`)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <Cpu size={15} />
              Add first job
            </button>
            <button
              onClick={() => { setDraft(INITIAL_DRAFT); setCreatedProjectId(null); setPageState('form') }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-colors"
            >
              <PlusCircle size={15} />
              New project
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
