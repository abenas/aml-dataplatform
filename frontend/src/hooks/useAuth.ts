import { useState, useEffect } from 'react'
import type { AuthSession } from '../schemas/auth.schema'
import { authService } from '../services/auth.service'

interface AuthState {
  session: AuthSession | null
  isLoading: boolean
  isAuthenticated: boolean
}

export function useAuth(): AuthState & { signOut: () => void } {
  const [state, setState] = useState<AuthState>({ session: null, isLoading: true, isAuthenticated: false })

  useEffect(() => {
    const session = authService.loadSession()
    setState({ session, isLoading: false, isAuthenticated: session !== null })
  }, [])

  return { ...state, signOut: authService.signOut }
}
