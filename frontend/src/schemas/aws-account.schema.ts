import { z } from 'zod'

export const AwsAccountTypeSchema = z.enum(['consumer', 'producer'])

export const AwsAccountSchema = z.object({
  id: z.string(), // AWS account ID (12-digit)
  alias: z.string(), // human-readable name
  type: AwsAccountTypeSchema,
  region: z.string(), // e.g. us-east-1
  owner: z.string().optional(),
})

export type AwsAccountType = z.infer<typeof AwsAccountTypeSchema>
export type AwsAccount = z.infer<typeof AwsAccountSchema>

export const ACCOUNT_TYPE_LABELS: Record<AwsAccountType, string> = {
  consumer: 'Consumer (Lab)',
  producer: 'Producer (Prod)',
}
