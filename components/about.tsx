export function About() {
  return (
    <section id="over" className="over" aria-labelledby="over-kop">
      <div className="wrap over-in">
        <div className="over-tekst">
          <h2 id="over-kop">Abdullah</h2>
          <p className="groot">U appt met Abdullah, hij komt kijken en hij hangt het op. Er zit niemand tussen.</p>
          <p>Hij werkt met Ajax, Dahua en Hikvision. Als het hangt, stelt hij de app samen met u in. Ook na de installatie kunt u hem bereiken.</p>
        </div>
        <img className="over-a" src="/foto/raam.webp" width={1000} height={1083} loading="lazy" alt="Abdullah stelt een camera af naast een raam" />
        <img className="over-b" src="/foto/gevel.webp" width={1200} height={1040} loading="lazy" alt="Abdullah monteert een camera onder een zonnescherm" />
      </div>
    </section>
  )
}
