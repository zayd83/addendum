import Link from 'next/link'
import { Logo } from './logo'
import { whatsapp } from '@/lib/site'

const links = [
  { href: '/#diensten', label: 'Diensten' },
  { href: '/#producten', label: 'Producten' },
  { href: '/#werkwijze', label: 'Werkwijze' },
  { href: '/#over', label: 'Abdullah' },
]

export function Header() {
  return (
    <header className="header">
      <a className="skip" href="#inhoud">Naar de inhoud</a>
      <div className="wrap header-in">
        <Link href="/" aria-label="Addendum Networks & Security, naar de homepage"><Logo /></Link>
        <nav aria-label="Hoofdmenu">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <a className="btn btn-licht btn-small header-prijs" href="/#producten">Prijzen</a>
        <a className="btn btn-small header-cta" href={whatsapp()} target="_blank" rel="noopener noreferrer">App Abdullah</a>
      </div>
    </header>
  )
}
