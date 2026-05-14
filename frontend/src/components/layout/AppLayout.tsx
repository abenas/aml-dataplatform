import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Shield,
  LayoutDashboard,
  FolderGit2,
  Database,
  BookOpen,
  ArrowUpCircle,
  BarChart3,
  Settings,
  Bell,
  LogOut,
  RefreshCw,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { ROLE_LABELS } from '../../schemas/user.schema'
import { AccountSelector } from '../ui/AccountSelector'

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', available: true },
  { icon: FolderGit2, label: 'Projects', path: '/projects', available: true },
  { icon: Database, label: 'Data Catalog', path: '/catalog', available: false },
  { icon: BookOpen, label: 'Rules Inventory', path: '/rules', available: false },
  { icon: ArrowUpCircle, label: 'Promotions', path: '/promotions', available: false },
  { icon: BarChart3, label: 'Monitoring', path: '/monitoring', available: false },
  { icon: Settings, label: 'Administration', path: '/admin', available: false },
]

interface Props {
  children: React.ReactNode
  showAccountSelector?: boolean
}

export function AppLayout({ children, showAccountSelector = true }: Props) {
  const { session, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const user = session?.user

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <Shield size={17} className="text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white leading-tight">AML DataPlatform</div>
            <div className="text-xs text-slate-500 truncate">Data Pipeline Manager</div>
          </div>
          <button className="lg:hidden ml-auto text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label, path, available }) => {
            const active = location.pathname === path
            return (
              <button
                key={path}
                onClick={() => { if (available) { navigate(path); setSidebarOpen(false) } }}
                disabled={!available}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                  active
                    ? 'bg-blue-600/20 text-blue-300'
                    : available
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <Icon size={16} />
                <span className="flex-1">{label}</span>
                {!available && <span className="text-xs text-slate-600">soon</span>}
                {active && <ChevronRight size={14} className="text-blue-400" />}
              </button>
            )
          })}
        </nav>

        {/* User */}
        {user && (
          <div className="px-3 py-4 border-t border-slate-800">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800/50">
              <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center shrink-0 text-sm font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-white truncate">{user.name}</div>
                <div className="text-xs text-slate-500 truncate">{ROLE_LABELS[user.roles[0]]}</div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { window.location.href = '/login' }}
                  title="Switch user"
                  className="text-slate-500 hover:text-amber-400 transition-colors"
                >
                  <RefreshCw size={13} />
                </button>
                <button onClick={signOut} title="Sign out" className="text-slate-500 hover:text-red-400 transition-colors">
                  <LogOut size={15} />
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-slate-800 flex items-center gap-4 px-6 shrink-0">
          <button
            className="lg:hidden text-slate-400 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          {showAccountSelector && <AccountSelector />}
          <button className="relative text-slate-400 hover:text-white transition-colors">
            <Bell size={18} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-sm font-bold text-white">
            {user?.name.charAt(0) ?? '?'}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
