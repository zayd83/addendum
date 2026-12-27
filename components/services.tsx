import { whatsapp } from '@/lib/site'

const diensten = [
  { naam: 'Camera’s', tekst: 'Ophangen, aansluiten en instellen. U kijkt daarna live mee op uw telefoon en krijgt een melding bij beweging.', vraag: 'camera’s' },
  { naam: 'Alarm', tekst: 'Een draadloos alarm met melders op deuren en ramen, bewegingsmelders en een sirene. Koppelen aan een meldkamer kan ook.', vraag: 'een alarm' },
  { naam: 'Wifi en netwerk', tekst: 'Goed bereik in het hele pand. Abdullah meet waar het signaal wegvalt, hangt extra wifipunten op en test het daarna.', vraag: 'wifi' },
]

export function Services() {
  return (
    <section id="diensten" className="wrap diensten" aria-labelledby="diensten-kop">
      <div className="diensten-foto">
        <img src="/foto/bedrijfspand.webp" width={1000} height={1083} loading="lazy" alt="Zwarte camera op een beugel aan de gevel van een bedrijfspand" />
      </div>
      <div>
        <h2 id="diensten-kop">Diensten</h2>
        <dl>
          {diensten.map((d) => (
            <div key={d.naam}>
              <dt>{d.naam}</dt>
              <dd>
                {d.tekst}{' '}
                <a href={whatsapp(`Hallo Abdullah, ik heb een vraag over ${d.vraag}.`)} target="_blank" rel="noopener noreferrer">Vraag over {d.vraag}</a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
