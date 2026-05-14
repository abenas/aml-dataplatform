import type { AuthSession } from '../../schemas/auth.schema'
import type { GlobalEvent, PipelineEvent } from '../../schemas/event.schema'
import type { PendingProcess } from '../../schemas/pending-process.schema'
import type { PipelineMetrics, PlatformMetricsSummary } from '../../schemas/metrics.schema'
import type { AwsAccount } from '../../schemas/aws-account.schema'

export const MOCK_AWS_ACCOUNTS: AwsAccount[] = [
  {
    id: '123456789012',
    alias: 'aml-consumer-lab',
    type: 'consumer',
    region: 'us-east-1',
    owner: 'Data & Analytics',
  },
  {
    id: '987654321098',
    alias: 'aml-consumer-staging',
    type: 'consumer',
    region: 'us-east-1',
    owner: 'Data & Analytics',
  },
  {
    id: '111122223333',
    alias: 'aml-producer-prod',
    type: 'producer',
    region: 'us-east-1',
    owner: 'Platform Ops',
  },
]

export const MOCK_SESSION: AuthSession = {
  user: {
    id: 'a1b2c3d4-0000-0000-0000-000000000001',
    name: 'Ana Silva',
    email: 'ana.silva@company.com',
    roles: ['data_engineer', 'data_architect'],
    department: 'Data & Analytics',
  },
  token: {
    accessToken: 'mock-access-token',
    idToken: 'mock-id-token',
    expiresAt: Date.now() / 1000 + 3600,
  },
  provider: 'aws_sso',
}

export const MOCK_GLOBAL_EVENTS: GlobalEvent[] = [
  {
    id: 'e1000001-0000-0000-0000-000000000001',
    title: 'Platform maintenance scheduled',
    description: 'Scheduled maintenance window on 2026-05-15 from 02:00 to 04:00 UTC.',
    severity: 'warning',
    occurredAt: '2026-05-13T08:00:00Z',
    source: 'Platform Ops',
  },
  {
    id: 'e1000001-0000-0000-0000-000000000002',
    title: 'New AML rule set published',
    description: 'Rule set v3.2 is now available in the rules inventory.',
    severity: 'info',
    occurredAt: '2026-05-12T14:30:00Z',
    source: 'Governance Team',
  },
  {
    id: 'e1000001-0000-0000-0000-000000000003',
    title: 'Data catalog updated',
    description: '12 new datasets added from the transactions domain.',
    severity: 'success',
    occurredAt: '2026-05-12T09:15:00Z',
    source: 'Data Catalog',
  },
]

export const MOCK_PIPELINE_EVENTS: PipelineEvent[] = [
  {
    id: 'pe000001-0000-0000-0000-000000000001',
    pipelineId: 'pp000001-0000-0000-0000-000000000001',
    pipelineName: 'AML-TXN-001 Transaction Screening',
    awsAccountId: '111122223333',
    title: 'Pipeline completed successfully',
    severity: 'success',
    occurredAt: '2026-05-13T10:45:00Z',
  },
  {
    id: 'pe000001-0000-0000-0000-000000000002',
    pipelineId: 'pp000001-0000-0000-0000-000000000002',
    pipelineName: 'AML-KYC-003 Customer Risk Score',
    awsAccountId: '987654321098',
    title: 'Execution failed — OOM on Spark driver',
    severity: 'error',
    occurredAt: '2026-05-13T09:30:00Z',
  },
  {
    id: 'pe000001-0000-0000-0000-000000000003',
    pipelineId: 'pp000001-0000-0000-0000-000000000003',
    pipelineName: 'AML-NET-007 Network Analysis',
    awsAccountId: '987654321098',
    title: 'Pipeline promoted to next stage',
    severity: 'info',
    occurredAt: '2026-05-13T08:00:00Z',
  },
]

export const MOCK_PENDING_PROCESSES: PendingProcess[] = [
  {
    id: 'proc0001-0000-0000-0000-000000000001',
    type: 'code_review',
    priority: 'high',
    title: 'Review transformation logic for AML-TXN-002',
    description: 'PR #48 adds a new aggregation step for cross-border transactions.',
    requestedBy: 'Carlos Mendes',
    requestedAt: '2026-05-12T16:00:00Z',
    pipelineId: 'pp000001-0000-0000-0000-000000000004',
    pipelineName: 'AML-TXN-002 Cross-border Screening',
  },
  {
    id: 'proc0001-0000-0000-0000-000000000002',
    type: 'environment_promotion',
    priority: 'critical',
    title: 'Approve promotion of AML-KYC-003 to production',
    description: 'Pipeline passed all staging validations. Awaiting approval to promote.',
    requestedBy: 'Beatriz Costa',
    requestedAt: '2026-05-13T07:30:00Z',
    dueAt: '2026-05-14T18:00:00Z',
    pipelineId: 'pp000001-0000-0000-0000-000000000002',
    pipelineName: 'AML-KYC-003 Customer Risk Score',
  },
  {
    id: 'proc0001-0000-0000-0000-000000000003',
    type: 'access_approval',
    priority: 'medium',
    title: 'Grant read access to transactions_raw dataset',
    description: 'Felipe Rocha (Data Analyst) requested read access for exploratory analysis.',
    requestedBy: 'Felipe Rocha',
    requestedAt: '2026-05-11T11:00:00Z',
  },
]

export const MOCK_PIPELINE_METRICS: PipelineMetrics[] = [
  {
    pipelineId: 'pp000001-0000-0000-0000-000000000001',
    pipelineName: 'AML-TXN-001 Transaction Screening',
    status: 'success',
    lastRunAt: '2026-05-13T10:45:00Z',
    lastRunDuration: 382,
    successRate: 99.1,
    recordsProcessed: 4823100,
    awsAccountId: '111122223333',
  },
  {
    pipelineId: 'pp000001-0000-0000-0000-000000000002',
    pipelineName: 'AML-KYC-003 Customer Risk Score',
    status: 'failed',
    lastRunAt: '2026-05-13T09:30:00Z',
    lastRunDuration: null,
    successRate: 87.4,
    recordsProcessed: null,
    awsAccountId: '987654321098',
  },
  {
    pipelineId: 'pp000001-0000-0000-0000-000000000003',
    pipelineName: 'AML-NET-007 Network Analysis',
    status: 'running',
    lastRunAt: '2026-05-13T11:00:00Z',
    lastRunDuration: null,
    successRate: 94.5,
    recordsProcessed: null,
    awsAccountId: '987654321098',
  },
  {
    pipelineId: 'pp000001-0000-0000-0000-000000000005',
    pipelineName: 'AML-BEH-002 Behavioral Pattern Detection',
    status: 'pending',
    lastRunAt: null,
    lastRunDuration: null,
    successRate: 0,
    recordsProcessed: null,
    awsAccountId: '123456789012',
  },
]

export const MOCK_PLATFORM_SUMMARY: PlatformMetricsSummary = {
  totalPipelines: 14,
  runningPipelines: 3,
  failedPipelines: 1,
  successRate: 96.2,
  pendingProcesses: 3,
}
