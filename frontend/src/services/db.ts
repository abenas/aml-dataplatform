import Dexie, { type Table } from 'dexie'
import type { Project } from '../schemas/project.schema'
import type { SparkJob } from '../schemas/job.schema'
import type { AwsAccount } from '../schemas/aws-account.schema'
import type { Dataset } from '../schemas/dataset.schema'
import type { BusinessRule } from '../schemas/business-rule.schema'
import type { PipelineMetrics } from '../schemas/metrics.schema'
import type { PipelineEvent, GlobalEvent } from '../schemas/event.schema'
import type { PendingProcess } from '../schemas/pending-process.schema'

class AMLDatabase extends Dexie {
  projects!: Table<Project>
  jobs!: Table<SparkJob>
  awsAccounts!: Table<AwsAccount>
  datasets!: Table<Dataset>
  businessRules!: Table<BusinessRule>
  pipelineMetrics!: Table<PipelineMetrics>
  pipelineEvents!: Table<PipelineEvent>
  globalEvents!: Table<GlobalEvent>
  pendingProcesses!: Table<PendingProcess>

  constructor() {
    super('AMLDataPlatform')
    this.version(1).stores({
      projects:         'id, awsAccountId, status, createdAt',
      jobs:             'id, projectId, createdAt',
      awsAccounts:      'id, type',
      datasets:         'id, domain',
      businessRules:    'id, category, severity',
      pipelineMetrics:  'pipelineId, awsAccountId, status',
      pipelineEvents:   'id, pipelineId, awsAccountId',
      globalEvents:     'id',
      pendingProcesses: 'id, type',
    })
  }
}

export const db = new AMLDatabase()
