import { z } from 'zod'

export const EventSeveritySchema = z.enum(['info', 'warning', 'error', 'success'])

export const GlobalEventSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  severity: EventSeveritySchema,
  occurredAt: z.string().datetime(),
  source: z.string(),
})

export const PipelineEventSchema = z.object({
  id: z.string().uuid(),
  pipelineId: z.string().uuid(),
  pipelineName: z.string(),
  awsAccountId: z.string(),
  title: z.string(),
  severity: EventSeveritySchema,
  occurredAt: z.string().datetime(),
})

export type EventSeverity = z.infer<typeof EventSeveritySchema>
export type GlobalEvent = z.infer<typeof GlobalEventSchema>
export type PipelineEvent = z.infer<typeof PipelineEventSchema>
