import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Shield, Database, GitBranch, BarChart3 } from 'lucide-react'

const FEATURES = [
  {
    icon: Shield,
    title: 'AML Governance',
    description: 'Governed pipeline lifecycle with built-in AML rule inventory and audit trails.',
  },
  {
    icon: Database,
    title: 'Data Catalog Integration',
    description: 'Discover and use datasets directly from the centralized data catalog.',
  },
  {
    icon: GitBranch,
    title: 'Governed Pipeline Promotion',
    description: 'Promote pipelines through validation stages with engineer approval at every step.',
  },
  {
    icon: BarChart3,
    title: 'Real-time Monitoring',
    description: 'Track pipeline health, metrics, and events across all your AWS accounts.',
  },
]

export function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isLoading) return
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, isLoading, navigate])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <span className="font-semibold text-white tracking-tight">AML DataPlatform</span>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
        >
          Sign In
        </button>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/40 border border-blue-700/50 text-blue-300 text-xs font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          Anti-Money Laundering Data Platform
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-white">
          Build governed{' '}
          <span className="text-blue-400">AML data pipelines</span>
          <br />
          from study to production.
        </h1>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
          A unified platform for data engineers, analysts, scientists and governors to create,
          validate and promote Spark pipelines with full auditability across your AWS accounts.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors"
          >
            Get Started
          </button>
          <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-lg transition-colors border border-slate-700">
            View Documentation
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex gap-4 hover:border-slate-700 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-900/50 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-6 text-center text-slate-500 text-sm">
        AML DataPlatform &mdash; Internal Use Only
      </footer>
    </div>
  )
}
