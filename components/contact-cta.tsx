import { site, whatsapp } from '@/lib/site'

export function ContactCta() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-kop">
      <div className="wrap contact-in">
        <h2 id="contact-kop">Stuur een foto van de plek. Dan denkt Abdullah vast mee.</h2>
        <div className="knoppen">
          <a className="btn btn-wit" href={whatsapp('Hallo Abdullah, hierbij een foto van de plek waar ik een camera wil.')} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          <a className="btn btn-lijn" href={`tel:${site.phoneIntl}`}>Bel {site.phoneDisplay}</a>
        </div>
      </div>
    </section>
  )
}
