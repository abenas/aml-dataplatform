import { z } from 'zod'

export const RuleCategorySchema = z.enum([
  'transaction_monitoring',
  'customer_screening',
  'network_analysis',
  'sanctions_screening',
  'pep_screening',
  'fraud_detection',
  'reporting',
])

export const RuleSeveritySchema = z.enum(['low', 'medium', 'high', 'critical'])

export const BusinessRuleSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  category: RuleCategorySchema,
  severity: RuleSeveritySchema,
  version: z.string(),
  regulation: z.string().optional(), // e.g. FATF R.16, BACEN 4.595
  inputDatasets: z.array(z.string()), // dataset names this rule expects
})

export type RuleCategory = z.infer<typeof RuleCategorySchema>
export type RuleSeverity = z.infer<typeof RuleSeveritySchema>
export type BusinessRule = z.infer<typeof BusinessRuleSchema>

export const CATEGORY_LABELS: Record<RuleCategory, string> = {
  transaction_monitoring: 'Transaction Monitoring',
  customer_screening: 'Customer Screening',
  network_analysis: 'Network Analysis',
  sanctions_screening: 'Sanctions Screening',
  pep_screening: 'PEP Screening',
  fraud_detection: 'Fraud Detection',
  reporting: 'Reporting',
}
