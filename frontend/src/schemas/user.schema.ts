import { z } from 'zod'

export const UserRoleSchema = z.enum([
  'data_engineer',
  'data_analyst',
  'data_scientist',
  'data_architect',
  'data_governor',
  'data_curator',
  'platform_admin',
])

export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
  roles: z.array(UserRoleSchema).min(1),
  avatarUrl: z.string().url().optional(),
  department: z.string().optional(),
})

export type UserRole = z.infer<typeof UserRoleSchema>
export type User = z.infer<typeof UserSchema>

export const ROLE_LABELS: Record<UserRole, string> = {
  data_engineer: 'Data Engineer',
  data_analyst: 'Data Analyst',
  data_scientist: 'Data Scientist',
  data_architect: 'Data Architect',
  data_governor: 'Data Governor',
  data_curator: 'Data Curator',
  platform_admin: 'Platform Admin',
}
