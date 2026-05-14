import { z } from 'zod'

export const DatasetFormatSchema = z.enum(['parquet', 'delta', 'csv', 'json', 'orc'])

export const DatasetColumnSchema = z.object({
  name: z.string(),
  type: z.string(),
  nullable: z.boolean(),
  description: z.string().optional(),
})

export const DatasetDomainSchema = z.enum([
  'transactions',
  'customers',
  'accounts',
  'counterparties',
  'sanctions',
  'alerts',
  'reference',
])

export const DatasetSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  domain: DatasetDomainSchema,
  description: z.string(),
  format: DatasetFormatSchema,
  location: z.string(), // S3 path pattern
  columns: z.array(DatasetColumnSchema),
  owner: z.string(),
  tags: z.array(z.string()),
  rowCount: z.number().optional(),
  updatedAt: z.string().datetime(),
})

export type DatasetFormat = z.infer<typeof DatasetFormatSchema>
export type DatasetColumn = z.infer<typeof DatasetColumnSchema>
export type DatasetDomain = z.infer<typeof DatasetDomainSchema>
export type Dataset = z.infer<typeof DatasetSchema>

export const DOMAIN_LABELS: Record<DatasetDomain, string> = {
  transactions: 'Transactions',
  customers: 'Customers',
  accounts: 'Accounts',
  counterparties: 'Counterparties',
  sanctions: 'Sanctions',
  alerts: 'Alerts',
  reference: 'Reference',
}
