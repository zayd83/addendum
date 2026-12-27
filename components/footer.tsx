import { Logo } from './logo'
import { site, whatsapp } from '@/lib/site'

export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-in">
          <Logo />
          <ul>
            <li><a href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a></li>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          </ul>
          <p>© {new Date().getFullYear()} {site.name}{site.kvk && <>, KVK {site.kvk}</>}</p>
        </div>
      </footer>
      <div className="balk">
        <a href={`tel:${site.phoneIntl}`}>Bellen</a>
        <a className="balk-app" href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </>
  )
}
