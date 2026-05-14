import type { AuthSession, SSOProvider } from '../schemas/auth.schema'
import { MOCK_SESSION } from './mock/mock-data'
import type { MockPersona } from './mock/mock-personas'

const SESSION_KEY = 'aml_platform_session'

function saveSession(session: AuthSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

function clearSession(): void {
  localStorage.removeItem(SESSION_KEY)
}

function loadSession(): AuthSession | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    const session = JSON.parse(raw) as AuthSession
    if (session.token.expiresAt < Date.now() / 1000) {
      clearSession()
      return null
    }
    return session
  } catch {
    clearSession()
    return null
  }
}

// Initiates the OIDC PKCE redirect toward the chosen provider.
// In production this replaces location.href with the provider's authorization URL.
function initiateSSO(provider: SSOProvider): void {
  // TODO: replace with real OIDC PKCE flow per provider
  // AWS: https://<domain>.awsapps.com/start
  // Azure: https://login.microsoftonline.com/<tenant>/oauth2/v2.0/authorize
  // Okta:  https://<domain>.okta.com/oauth2/v1/authorize
  console.info(`[auth] Initiating SSO with provider: ${provider}`)

  // Development stub — simulate successful auth after 1 s
  setTimeout(() => {
    saveSession({ ...MOCK_SESSION, provider })
    window.location.href = '/dashboard'
  }, 1000)
}

function loginAsPersona(persona: MockPersona): void {
  saveSession(persona.session)
  window.location.href = '/dashboard'
}

function signOut(): void {
  clearSession()
  window.location.href = '/login'
}

export const authService = { loadSession, saveSession, clearSession, initiateSSO, loginAsPersona, signOut }
