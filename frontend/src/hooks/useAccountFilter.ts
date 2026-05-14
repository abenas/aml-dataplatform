import { createContext, useContext } from 'react'
import type { AwsAccount } from '../schemas/aws-account.schema'

export const ALL_ACCOUNTS_ID = 'all'

export interface AccountFilterState {
  selectedAccountId: string // account ID or ALL_ACCOUNTS_ID
  setSelectedAccountId: (id: string) => void
  accounts: AwsAccount[]
  selectedAccount: AwsAccount | null
}

export const AccountFilterContext = createContext<AccountFilterState>({
  selectedAccountId: ALL_ACCOUNTS_ID,
  setSelectedAccountId: () => {},
  accounts: [],
  selectedAccount: null,
})

export function useAccountFilter(): AccountFilterState {
  return useContext(AccountFilterContext)
}
