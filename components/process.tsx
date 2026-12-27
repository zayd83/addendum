const stappen = [
  { naam: 'U stuurt een appje', tekst: 'Vertel wat u wilt beveiligen of waar de wifi wegvalt. Een foto helpt. U krijgt binnen 24 uur antwoord.' },
  { naam: 'Abdullah komt kijken', tekst: 'Hij bekijkt de plek, geeft advies en maakt een offerte. Dat is gratis en u zit nergens aan vast.' },
  { naam: 'Hij installeert het', tekst: 'Daarna laat hij zien hoe de app werkt. Heeft u later een vraag, dan appt u hem gewoon weer.' },
]

export function Process() {
  return (
    <section id="werkwijze" className="wrap werkwijze" aria-labelledby="werkwijze-kop">
      <h2 id="werkwijze-kop">Werkwijze</h2>
      <ol>
        {stappen.map((s) => (
          <li key={s.naam}><h3>{s.naam}</h3><p>{s.tekst}</p></li>
        ))}
      </ol>
    </section>
  )
}
