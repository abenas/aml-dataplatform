import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Loader2, FlaskConical } from 'lucide-react'
import { clsx } from 'clsx'
import { authService } from '../services/auth.service'
import { MOCK_PERSONAS } from '../services/mock/mock-personas'
import { ROLE_LABELS } from '../schemas/user.schema'
import type { SSOProvider } from '../schemas/auth.schema'
import type { MockPersona } from '../services/mock/mock-personas'

const PROVIDERS: { id: SSOProvider; label: string; description: string; logo: string }[] = [
  { id: 'aws_sso', label: 'AWS IAM Identity Center', description: 'Sign in with your corporate AWS SSO account', logo: '🟠' },
  { id: 'azure_ad', label: 'Microsoft Azure AD', description: 'Sign in with your Microsoft work account', logo: '🔵' },
  { id: 'okta', label: 'Okta', description: 'Sign in with your Okta identity', logo: '⚪' },
]

const AVATAR_COLORS: Record<string, string> = {
  blue: 'bg-blue-700',
  purple: 'bg-purple-700',
  amber: 'bg-amber-700',
  emerald: 'bg-emerald-700',
  orange: 'bg-orange-700',
  cyan: 'bg-cyan-700',
  rose: 'bg-rose-700',
}

const ROLE_CHIP_COLORS: Record<string, string> = {
  blue: 'bg-blue-900/60 text-blue-300 border-blue-700/50',
  purple: 'bg-purple-900/60 text-purple-300 border-purple-700/50',
  amber: 'bg-amber-900/60 text-amber-300 border-amber-700/50',
  emerald: 'bg-emerald-900/60 text-emerald-300 border-emerald-700/50',
  orange: 'bg-orange-900/60 text-orange-300 border-orange-700/50',
  cyan: 'bg-cyan-900/60 text-cyan-300 border-cyan-700/50',
  rose: 'bg-rose-900/60 text-rose-300 border-rose-700/50',
}

function PersonaCard({ persona }: { persona: MockPersona }) {
  const initials = persona.label.split(' ').map((n) => n[0]).join('').slice(0, 2)
  const chipColor = ROLE_CHIP_COLORS[persona.color]

  return (
    <button
      onClick={() => authService.loginAsPersona(persona)}
      className="w-full flex items-center gap-3 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-xl text-left transition-all group"
    >
      <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold text-white', AVATAR_COLORS[persona.color])}>
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-white truncate">{persona.label}</div>
        <div className="flex flex-wrap gap-1 mt-0.5">
          {persona.session.user.roles.map((role) => (
            <span key={role} className={clsx('inline-flex text-xs px-1.5 py-0 rounded border leading-5', chipColor)}>
              {ROLE_LABELS[role]}
            </span>
          ))}
        </div>
      </div>
    </button>
  )
}

export function LoginPage() {
  const [loadingProvider, setLoadingProvider] = useState<SSOProvider | null>(null)
  const [showPersonas, setShowPersonas] = useState(false)
  const navigate = useNavigate()

  function handleSSO(provider: SSOProvider) {
    setLoadingProvider(provider)
    authService.initiateSSO(provider)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 border-r border-slate-800 flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <span className="font-semibold text-white tracking-tight">AML DataPlatform</span>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Governed pipelines<br />for AML intelligence.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            A secure, auditable environment for building and promoting
            Anti-Money Laundering data pipelines across your organization.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { label: 'Pipelines', value: '14+' },
              { label: 'Datasets', value: '50+' },
              { label: 'AWS Accounts', value: 'Multi' },
              { label: 'AML Rules', value: '200+' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-slate-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-400">{value}</div>
                <div className="text-slate-400 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-slate-600 text-xs">Internal use only &mdash; Authorized personnel only</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto">
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <span className="font-semibold text-white tracking-tight">AML DataPlatform</span>
        </div>

        <div className="w-full max-w-sm">
          {/* SSO section */}
          <h1 className="text-2xl font-bold text-white mb-2">Sign in</h1>
          <p className="text-slate-400 text-sm mb-8">
            Use your corporate identity provider to access the platform.
          </p>

          <div className="space-y-3">
            {PROVIDERS.map(({ id, label, description, logo }) => (
              <button
                key={id}
                onClick={() => handleSSO(id)}
                disabled={loadingProvider !== null}
                className="w-full flex items-center gap-4 px-4 py-3.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700 hover:border-slate-600 rounded-xl text-left transition-all group"
              >
                <span className="text-2xl w-8 text-center">{logo}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">{label}</div>
                  <div className="text-xs text-slate-400 truncate">{description}</div>
                </div>
                {loadingProvider === id ? (
                  <Loader2 size={16} className="text-blue-400 animate-spin shrink-0" />
                ) : (
                  <svg className="w-4 h-4 text-slate-500 group-hover:text-slate-300 shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          {loadingProvider && (
            <p className="mt-4 text-center text-sm text-slate-400 animate-pulse">
              Redirecting to identity provider…
            </p>
          )}

          {/* Dev personas */}
          <div className="mt-6 border border-amber-700/40 rounded-xl overflow-hidden">
            <button
              onClick={() => setShowPersonas((v) => !v)}
              className="w-full flex items-center gap-2.5 px-4 py-3 bg-amber-900/20 hover:bg-amber-900/30 transition-colors text-left"
            >
              <FlaskConical size={14} className="text-amber-400 shrink-0" />
              <span className="text-xs font-semibold text-amber-300 flex-1">Development — Mock Personas</span>
              <span className="text-xs text-amber-600">{showPersonas ? '▲' : '▼'}</span>
            </button>

            {showPersonas && (
              <div className="px-3 pb-3 pt-2 space-y-2 border-t border-amber-700/30 bg-slate-900/50">
                <p className="text-xs text-slate-500 pb-1">
                  Click any persona to log in instantly. No credentials required.
                </p>
                {MOCK_PERSONAS.map((persona) => (
                  <PersonaCard key={persona.id} persona={persona} />
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800">
            <p className="text-xs text-slate-500 text-center">
              Access is restricted to authorized personnel. All sessions are logged
              and subject to audit under the organization's data governance policy.
            </p>
          </div>

          <button
            onClick={() => navigate('/')}
            className="mt-6 w-full text-center text-sm text-slate-500 hover:text-slate-400 transition-colors"
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  )
}
