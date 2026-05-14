import { z } from 'zod'

export const PipelineStatusSchema = z.enum([
  'running',
  'success',
  'failed',
  'pending',
  'paused',
])

export const PipelineMetricsSchema = z.object({
  pipelineId: z.string().uuid(),
  pipelineName: z.string(),
  status: PipelineStatusSchema,
  lastRunAt: z.string().datetime().nullable(),
  lastRunDuration: z.number().nullable(), // seconds
  successRate: z.number().min(0).max(100), // percentage
  recordsProcessed: z.number().nullable(),
  awsAccountId: z.string(),
})

export const PlatformMetricsSummarySchema = z.object({
  totalPipelines: z.number(),
  runningPipelines: z.number(),
  failedPipelines: z.number(),
  successRate: z.number(),
  pendingProcesses: z.number(),
})

export type PipelineStatus = z.infer<typeof PipelineStatusSchema>
export type PipelineMetrics = z.infer<typeof PipelineMetricsSchema>
export type PlatformMetricsSummary = z.infer<typeof PlatformMetricsSummarySchema>
