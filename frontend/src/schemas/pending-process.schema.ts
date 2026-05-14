import { z } from 'zod'

export const ProcessTypeSchema = z.enum([
  'code_review',
  'access_approval',
  'environment_promotion',
  'policy_review',
  'data_contract_approval',
])

export const ProcessPrioritySchema = z.enum(['low', 'medium', 'high', 'critical'])

export const PendingProcessSchema = z.object({
  id: z.string().uuid(),
  type: ProcessTypeSchema,
  priority: ProcessPrioritySchema,
  title: z.string(),
  description: z.string(),
  requestedBy: z.string(),
  requestedAt: z.string().datetime(),
  dueAt: z.string().datetime().optional(),
  pipelineId: z.string().uuid().optional(),
  pipelineName: z.string().optional(),
})

export type ProcessType = z.infer<typeof ProcessTypeSchema>
export type ProcessPriority = z.infer<typeof ProcessPrioritySchema>
export type PendingProcess = z.infer<typeof PendingProcessSchema>

export const PROCESS_TYPE_LABELS: Record<ProcessType, string> = {
  code_review: 'Code Review',
  access_approval: 'Access Approval',
  environment_promotion: 'Environment Promotion',
  policy_review: 'Policy Review',
  data_contract_approval: 'Data Contract Approval',
}
