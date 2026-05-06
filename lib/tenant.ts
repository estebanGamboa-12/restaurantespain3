import { headers } from 'next/headers'

export type Tenant = {
  slug: string
  name: string
  city: string
  area: string
  phone: string
  phoneHref: string
  email: string
  address: string
  hours: string
  cuisine: string
  established: string
}

const DEMO_TENANTS: Record<string, Partial<Tenant>> = {
  'casa-brasa': {
    name: 'Casa Brasa',
    area: 'Chueca',
    city: 'Madrid',
    phone: '+34 91 234 5678',
    phoneHref: '+34912345678',
    email: 'reservas@casabrasa.es',
    address: 'Calle del Barquillo 18, 28004 Madrid',
  },
  'taberna-norte': {
    name: 'Taberna Norte',
    area: 'El Born',
    city: 'Barcelona',
    phone: '+34 93 456 7890',
    phoneHref: '+34934567890',
    email: 'hola@tabernanorte.es',
    address: 'Carrer del Rec 24, 08003 Barcelona',
  },
}

const DEFAULT_TENANT: Tenant = {
  slug: 'casa-brasa',
  name: 'Casa Brasa',
  city: 'Madrid',
  area: 'Chueca',
  phone: '+34 91 234 5678',
  phoneHref: '+34912345678',
  email: 'reservas@casabrasa.es',
  address: 'Calle del Barquillo 18, 28004 Madrid',
  hours: 'Mar - Dom / 13:30 - 00:00',
  cuisine: 'Cocina espanola de brasa',
  established: 'Est. 2020',
}

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function getTenantFromHost(host?: string | null): Tenant {
  const cleanHost = (host ?? '').split(':')[0].toLowerCase()
  const slug =
    cleanHost.endsWith('.esteban-dev.com')
      ? cleanHost.replace('.esteban-dev.com', '')
      : DEFAULT_TENANT.slug

  const overrides = DEMO_TENANTS[slug] ?? {}

  return {
    ...DEFAULT_TENANT,
    slug,
    name: overrides.name ?? titleFromSlug(slug) ?? DEFAULT_TENANT.name,
    ...overrides,
  }
}

export function getTenant() {
  return getTenantFromHost(headers().get('host'))
}
