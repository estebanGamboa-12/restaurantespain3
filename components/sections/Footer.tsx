import Link from 'next/link'
import type { Tenant } from '@/lib/tenant'

const fallbackTenant: Tenant = {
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

export default function Footer({ tenant = fallbackTenant }: { tenant?: Tenant }) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-bone pt-16 md:pt-20 pb-8">
      <div className="container-x">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 mb-16 md:mb-20">
          <div className="md:col-span-5">
            <Link href="/" className="font-sans font-bold text-3xl tracking-tight2">
              {tenant.name}<span className="font-serif italic font-normal text-rust">.</span>
            </Link>
            <p className="mt-6 max-w-[34ch] text-sm text-bone/60 leading-relaxed">
              {tenant.cuisine} en {tenant.area}. Reservas, carta y sobremesa en
              una experiencia pensada para verse bien en cualquier pantalla.
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <span className="label-light block mb-4">Visitar</span>
            <ul className="space-y-2 text-sm text-bone/85">
              <li><Link href="/menu" data-cursor="VIEW">Menu</Link></li>
              <li><Link href="/journal" data-cursor="READ">Historias</Link></li>
              <li><Link href="/reserve" data-cursor="BOOK">Reservar</Link></li>
              <li><a href="#chef" data-cursor="MEET">Cocina</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <span className="label-light block mb-4">Social</span>
            <ul className="space-y-2 text-sm text-bone/85">
              <li><a href="#" data-cursor="GO">Instagram</a></li>
              <li><a href="#" data-cursor="GO">WhatsApp</a></li>
              <li><a href="#" data-cursor="GO">Maps</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <span className="label-light block mb-4">Contacto</span>
            <ul className="space-y-2 text-sm text-bone/85 break-words">
              <li><a href={`tel:${tenant.phoneHref}`}>{tenant.phone}</a></li>
              <li><a href={`mailto:${tenant.email}`}>{tenant.email}</a></li>
              <li>{tenant.address}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-bone/15 flex flex-col md:flex-row gap-4 md:items-end justify-between">
          <p className="font-serif italic text-[clamp(56px,12vw,180px)] leading-[0.85] text-bone/95 break-words">
            {tenant.name.toLowerCase()}<span className="text-rust">.</span>
          </p>
          <div className="flex flex-col md:items-end gap-1 label-light">
            <span>{year} {tenant.name} / {tenant.city}</span>
            <span>Demo restaurantes Espana / esteban-dev.com</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
