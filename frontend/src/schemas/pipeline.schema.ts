import { z } from 'zod'
import { PipelineStatusSchema } from './metrics.schema'

export const TransformationTypeSchema = z.enum([
  'filter',
  'join',
  'aggregate',
  'enrich',
  'deduplicate',
  'map',
])

export const TransformationSchema = z.object({
  id: z.string().uuid(),
  type: TransformationTypeSchema,
  name: z.string(),
  description: z.string(),
  sourceDatasets: z.array(z.string()),
})

export const PipelineSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string(),
  status: PipelineStatusSchema,
  awsAccountId: z.string(),
  selectedDatasetIds: z.array(z.string()),
  transformations: z.array(TransformationSchema),
  selectedRuleIds: z.array(z.string()),
  createdBy: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  lastRunAt: z.string().datetime().nullable(),
  lastRunDuration: z.number().nullable(),
  successRate: z.number(),
})

// JobDraft: used when creating a Spark job inside a project
export const JobDraftSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  selectedDatasetIds: z.array(z.string()),
  transformations: z.array(TransformationSchema),
  selectedRuleIds: z.array(z.string()),
})

export type JobDraft = z.infer<typeof JobDraftSchema>
export type TransformationType = z.infer<typeof TransformationTypeSchema>
export type Transformation = z.infer<typeof TransformationSchema>
export type Pipeline = z.infer<typeof PipelineSchema>

export const TRANSFORMATION_TYPE_LABELS: Record<TransformationType, string> = {
  filter: 'Filter',
  join: 'Join',
  aggregate: 'Aggregate',
  enrich: 'Enrich',
  deduplicate: 'Deduplicate',
  map: 'Map / Transform',
}

export const TRANSFORMATION_TYPE_DESCRIPTIONS: Record<TransformationType, string> = {
  filter: 'Remove rows that do not match a condition',
  join: 'Combine two datasets on a common key',
  aggregate: 'Group and compute aggregations (sum, count, avg…)',
  enrich: 'Add derived or external fields to records',
  deduplicate: 'Remove duplicate records based on key fields',
  map: 'Rename, cast or normalize field values',
}
