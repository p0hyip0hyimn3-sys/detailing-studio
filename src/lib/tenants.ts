import { tenantSchema, type Tenant } from './schema'
import tenantJson from '../../tenants/vibestudio/tenant.json'

const rawTenants: unknown[] = [tenantJson]

export const tenants: Tenant[] = rawTenants.map((raw, index) => {
  const parsed = tenantSchema.safeParse(raw)
  if (!parsed.success) {
    console.error(`tenant.json #${index}:`, parsed.error.issues)
    throw new Error(`Настройки студии #${index} не прошли проверку Zod`)
  }
  return parsed.data
})

export function getTenant(slug: string): Tenant | undefined {
  return tenants.find((tenant) => tenant.slug === slug)
}

export const defaultTenantSlug = tenants[0]?.slug ?? ''
