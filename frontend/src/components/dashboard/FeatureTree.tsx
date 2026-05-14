import { useNavigate } from 'react-router-dom'
import { PlusCircle, List, Database, BookOpen, ArrowUpCircle, BarChart3, Settings } from 'lucide-react'

interface FeatureItem {
  icon: React.ElementType
  label: string
  description: string
  path: string
  available: boolean
}

const FEATURES: FeatureItem[] = [
  {
    icon: PlusCircle,
    label: 'Create Project',
    description: 'Start a new AML data pipeline from scratch',
    path: '/projects/new',
    available: true,
  },
  {
    icon: List,
    label: 'List Projects',
    description: 'Browse and manage your existing pipelines',
    path: '/projects',
    available: true,
  },
  {
    icon: Database,
    label: 'Data Catalog',
    description: 'Explore available datasets for your pipelines',
    path: '/catalog',
    available: false,
  },
  {
    icon: BookOpen,
    label: 'Rules Inventory',
    description: 'Manage AML business rules applied to pipelines',
    path: '/rules',
    available: false,
  },
  {
    icon: ArrowUpCircle,
    label: 'Environment Promotion',
    description: 'Promote pipelines across study → dev → staging → prod',
    path: '/promotions',
    available: false,
  },
  {
    icon: BarChart3,
    label: 'Monitoring',
    description: 'Full observability across all pipelines and accounts',
    path: '/monitoring',
    available: false,
  },
  {
    icon: Settings,
    label: 'Administration',
    description: 'Manage users, groups, AWS accounts, and permissions',
    path: '/admin',
    available: false,
  },
]

export function FeatureTree() {
  const navigate = useNavigate()

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl">
      <div className="px-5 py-4 border-b border-slate-800">
        <h2 className="text-sm font-semibold text-white">Platform Features</h2>
      </div>
      <ul className="divide-y divide-slate-800">
        {FEATURES.map(({ icon: Icon, label, description, path, available }) => (
          <li key={label}>
            <button
              onClick={() => available && navigate(path)}
              disabled={!available}
              className="w-full px-5 py-4 flex items-center gap-4 text-left hover:bg-slate-800/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-800 group-hover:bg-slate-700 flex items-center justify-center shrink-0 transition-colors">
                <Icon size={16} className={available ? 'text-blue-400' : 'text-slate-500'} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white">{label}</span>
                  {!available && (
                    <span className="text-xs text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">soon</span>
                  )}
                </div>
                <p className="text-xs text-slate-400 truncate">{description}</p>
              </div>
              {available && (
                <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-400 shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
