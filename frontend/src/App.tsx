import { useEffect, useMemo, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useLiveQuery } from 'dexie-react-hooks'
import { AppRouter } from './router/AppRouter'
import { AccountFilterContext, ALL_ACCOUNTS_ID } from './hooks/useAccountFilter'
import { db } from './services/db'
import { seedDatabase } from './services/db-seed'

const queryClient = new QueryClient()

function AppWithProviders() {
  const [selectedAccountId, setSelectedAccountId] = useState(ALL_ACCOUNTS_ID)

  useEffect(() => {
    seedDatabase().catch(console.error)
  }, [])

  const accounts = useLiveQuery(() => db.awsAccounts.toArray()) ?? []

  const accountFilterValue = useMemo(() => ({
    selectedAccountId,
    setSelectedAccountId,
    accounts,
    selectedAccount: accounts.find((a) => a.id === selectedAccountId) ?? null,
  }), [selectedAccountId, accounts])

  return (
    <AccountFilterContext.Provider value={accountFilterValue}>
      <AppRouter />
    </AccountFilterContext.Provider>
  )
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppWithProviders />
    </QueryClientProvider>
  )
}
