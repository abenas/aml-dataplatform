import type { AuthSession } from '../../schemas/auth.schema'
import type { UserRole } from '../../schemas/user.schema'

export interface MockPersona {
  id: string
  label: string
  color: string // Tailwind color name used for avatar background
  session: AuthSession
}

function makeToken() {
  return {
    accessToken: 'mock-access-token',
    idToken: 'mock-id-token',
    expiresAt: Math.floor(Date.now() / 1000) + 28800, // 8 h
  }
}

function persona(
  id: string,
  name: string,
  email: string,
  roles: UserRole[],
  department: string,
  color: string,
): MockPersona {
  return {
    id,
    label: name,
    color,
    session: {
      user: { id, name, email, roles, department },
      token: makeToken(),
      provider: 'aws_sso',
    },
  }
}

export const MOCK_PERSONAS: MockPersona[] = [
  persona(
    'a1b2c3d4-0000-0000-0000-000000000001',
    'Ana Silva',
    'ana.silva@company.com',
    ['data_engineer', 'data_architect'],
    'Data & Analytics',
    'blue',
  ),
  persona(
    'a1b2c3d4-0000-0000-0000-000000000002',
    'Carlos Mendes',
    'carlos.mendes@company.com',
    ['data_analyst'],
    'Financial Intelligence',
    'purple',
  ),
  persona(
    'a1b2c3d4-0000-0000-0000-000000000003',
    'Beatriz Costa',
    'beatriz.costa@company.com',
    ['data_scientist'],
    'Data & Analytics',
    'amber',
  ),
  persona(
    'a1b2c3d4-0000-0000-0000-000000000004',
    'Felipe Rocha',
    'felipe.rocha@company.com',
    ['data_governor'],
    'Data Governance Office',
    'emerald',
  ),
  persona(
    'a1b2c3d4-0000-0000-0000-000000000005',
    'Juliana Lima',
    'juliana.lima@company.com',
    ['data_curator'],
    'Data Governance Office',
    'orange',
  ),
  persona(
    'a1b2c3d4-0000-0000-0000-000000000006',
    'Ricardo Oliveira',
    'ricardo.oliveira@company.com',
    ['data_architect'],
    'Enterprise Architecture',
    'cyan',
  ),
  persona(
    'a1b2c3d4-0000-0000-0000-000000000007',
    'Sofia Martins',
    'sofia.martins@company.com',
    ['platform_admin'],
    'Platform Engineering',
    'rose',
  ),
]
