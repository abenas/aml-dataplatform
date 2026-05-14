import { db } from './db'
import {
  MOCK_AWS_ACCOUNTS,
  MOCK_PIPELINE_EVENTS,
  MOCK_PIPELINE_METRICS,
  MOCK_GLOBAL_EVENTS,
  MOCK_PENDING_PROCESSES,
} from './mock/mock-data'
import { MOCK_DATASETS, MOCK_BUSINESS_RULES, MOCK_PIPELINES } from './mock/mock-catalog'
import type { Project } from '../schemas/project.schema'

export async function seedDatabase(): Promise<void> {
  const alreadySeeded = await db.awsAccounts.count()
  if (alreadySeeded > 0) return

  const projectsFromPipelines: Project[] = MOCK_PIPELINES.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    awsAccountId: p.awsAccountId,
    status: p.status,
    jobCount: p.transformations.length,
    createdBy: p.createdBy,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
    lastRunAt: p.lastRunAt,
    successRate: p.successRate,
  }))

  await db.transaction(
    'rw',
    [
      db.projects,
      db.awsAccounts,
      db.datasets,
      db.businessRules,
      db.pipelineMetrics,
      db.pipelineEvents,
      db.globalEvents,
      db.pendingProcesses,
    ],
    async () => {
      await db.awsAccounts.bulkAdd(MOCK_AWS_ACCOUNTS)
      await db.datasets.bulkAdd(MOCK_DATASETS)
      await db.businessRules.bulkAdd(MOCK_BUSINESS_RULES)
      await db.projects.bulkAdd(projectsFromPipelines)
      await db.pipelineMetrics.bulkAdd(MOCK_PIPELINE_METRICS)
      await db.pipelineEvents.bulkAdd(MOCK_PIPELINE_EVENTS)
      await db.globalEvents.bulkAdd(MOCK_GLOBAL_EVENTS)
      await db.pendingProcesses.bulkAdd(MOCK_PENDING_PROCESSES)
    },
  )
}
