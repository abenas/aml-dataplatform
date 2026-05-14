import { z } from 'zod'
import { PipelineStatusSchema } from './metrics.schema'

// A Project is the orchestrator. It holds the lifecycle context.
// Jobs (Spark tasks with datasets, transformations, rules) are children of a project.
export const ProjectDraftSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  awsAccountId: z.string().min(1), // consumer account only
})

export const ProjectSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string(),
  awsAccountId: z.string(),
  status: PipelineStatusSchema,
  jobCount: z.number(),
  createdBy: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  lastRunAt: z.string().datetime().nullable(),
  successRate: z.number(),
})

export type ProjectDraft = z.infer<typeof ProjectDraftSchema>
export type Project = z.infer<typeof ProjectSchema>
