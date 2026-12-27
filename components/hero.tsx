import { site, whatsapp } from '@/lib/site'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-kop">
      <div className="hero-tekst">
        <h1 id="hero-kop">Camera’s, alarm en wifi. Abdullah komt het zelf installeren.</h1>
        <p className="intro">Voor woningen en bedrijven in Rotterdam, Den Haag en de rest van Zuid-Holland. Verder weg kan ook, app gerust.</p>
        <div className="knoppen">
          <a className="btn" href={whatsapp('Hallo Abdullah, ik wil graag advies over camera’s, alarm of wifi.')} target="_blank" rel="noopener noreferrer">Vraag advies via WhatsApp</a>
          <a className="btn btn-licht" href="#producten">Bekijk de prijzen</a>
        </div>
        <p className="bel">Liever bellen? <a href={`tel:${site.phoneIntl}`}>{site.phoneDisplay}</a></p>
      </div>
      <div className="hero-foto">
        <img src="/foto/monteren.webp" width={1200} height={1440} alt="Abdullah hangt een zwarte beveiligingscamera op aan een bakstenen gevel" fetchPriority="high" />
      </div>
    </section>
  )
}
