import { z } from 'zod'
import { UserSchema } from './user.schema'

export const SSOProviderSchema = z.enum(['aws_sso', 'azure_ad', 'okta'])

export const AuthTokenSchema = z.object({
  accessToken: z.string(),
  idToken: z.string(),
  refreshToken: z.string().optional(),
  expiresAt: z.number(), // Unix timestamp
})

export const AuthSessionSchema = z.object({
  user: UserSchema,
  token: AuthTokenSchema,
  provider: SSOProviderSchema,
})

export type SSOProvider = z.infer<typeof SSOProviderSchema>
export type AuthToken = z.infer<typeof AuthTokenSchema>
export type AuthSession = z.infer<typeof AuthSessionSchema>

export const SSO_PROVIDER_LABELS: Record<SSOProvider, string> = {
  aws_sso: 'AWS IAM Identity Center',
  azure_ad: 'Microsoft Azure AD',
  okta: 'Okta',
}
