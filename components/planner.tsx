'use client'

import { useState } from 'react'
import { whatsapp } from '@/lib/site'

type Plek = { id: string; label: string; x: number; y: number; richting: number; breed: number; ver: number }

// x en y op de tekening. richting: 0 is rechts, 90 is naar beneden.
const plekken: Plek[] = [
  { id: 'voordeur', label: 'Voordeur', x: 250, y: 372, richting: 90, breed: 110, ver: 88 },
  { id: 'oprit', label: 'Oprit en auto', x: 392, y: 366, richting: 62, breed: 80, ver: 108 },
  { id: 'zijkant', label: 'Zijkant van het huis', x: 188, y: 290, richting: 180, breed: 105, ver: 118 },
  { id: 'achtertuin', label: 'Achtertuin', x: 300, y: 208, richting: 270, breed: 110, ver: 168 },
  { id: 'schuur', label: 'Schuur of poort', x: 182, y: 106, richting: 28, breed: 80, ver: 110 },
]

function kegel(p: Plek) {
  const punt = (graden: number) => {
    const r = (graden * Math.PI) / 180
    return `${(p.x + p.ver * Math.cos(r)).toFixed(1)} ${(p.y + p.ver * Math.sin(r)).toFixed(1)}`
  }
  return `M${p.x} ${p.y}L${punt(p.richting - p.breed / 2)}A${p.ver} ${p.ver} 0 0 1 ${punt(p.richting + p.breed / 2)}Z`
}

function opsomming(woorden: string[]) {
  if (woorden.length < 2) return woorden.join('')
  return `${woorden.slice(0, -1).join(', ')} en ${woorden[woorden.length - 1]}`
}

export function Planner() {
  const [aan, setAan] = useState<string[]>(['voordeur'])
  const [pand, setPand] = useState<'woning' | 'bedrijf'>('woning')
  const wissel = (id: string) => setAan((nu) => (nu.includes(id) ? nu.filter((x) => x !== id) : [...nu, id]))

  const gekozen = plekken.filter((p) => aan.includes(p.id)).map((p) => p.label.toLowerCase())
  const bericht = gekozen.length
    ? `Hallo Abdullah, ik wil graag zicht op: ${opsomming(gekozen)}. Het gaat om een ${pand}. Wat raadt u aan?`
    : `Hallo Abdullah, ik wil graag camera’s bij mijn ${pand}. Kunt u meedenken over de plekken?`

  return (
    <section className="planner" aria-labelledby="planner-kop">
      <div className="wrap planner-in">
        <div className="planner-keuze">
          <h2 id="planner-kop">Waar wilt u zicht op?</h2>
          <p>Tik de plekken aan. U ziet op de tekening wat een camera daar ongeveer ziet.</p>
          <fieldset>
            <legend className="sr">Plekken</legend>
            {plekken.map((p) => (
              <label key={p.id} className="keuze">
                <input type="checkbox" checked={aan.includes(p.id)} onChange={() => wissel(p.id)} />
                <span>{p.label}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="pand">
            <legend className="sr">Soort pand</legend>
            {(['woning', 'bedrijf'] as const).map((s) => (
              <label key={s} className="keuze keuze-rond">
                <input type="radio" name="pand" checked={pand === s} onChange={() => setPand(s)} />
                <span>{s === 'woning' ? 'Woning' : 'Bedrijf'}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <svg className="kaart" viewBox="40 14 480 520" role="img" aria-label={gekozen.length ? `Plattegrond met zicht op ${opsomming(gekozen)}` : 'Plattegrond van een huis met tuin en oprit, nog geen plek gekozen'}>
          <rect x="60" y="30" width="440" height="440" rx="4" className="k-gras" />
          <rect x="60" y="484" width="440" height="40" className="k-straat" />
          <path d="M72 504h416" className="k-streep" />
          <rect x="396" y="250" width="82" height="234" className="k-pad" />
          <rect x="232" y="370" width="36" height="114" className="k-pad" />
          <rect x="216" y="150" width="168" height="60" className="k-pad" />
          <g className="k-boom"><circle cx="446" cy="82" r="30" /><circle cx="420" cy="158" r="19" /><circle cx="96" cy="436" r="22" /></g>
          <g className="k-kegels">
            {plekken.map((p) => <path key={p.id} d={kegel(p)} className={aan.includes(p.id) ? 'aan' : ''} />)}
          </g>
          <rect x="84" y="54" width="98" height="66" className="k-schuur" />
          <path d="M84 87h98" className="k-nok" />
          <rect x="188" y="208" width="204" height="164" className="k-huis" />
          <path d="M188 290h204M188 208l40 82-40 82M392 208l-40 82 40 82" className="k-nok" />
          <g className="k-auto"><rect x="414" y="388" width="46" height="82" rx="11" /><rect x="420" y="408" width="34" height="16" rx="4" className="k-ruit" /><rect x="421" y="446" width="32" height="11" rx="4" className="k-ruit" /></g>
          {plekken.map((p) => (
            <g key={p.id} className={`k-punt ${aan.includes(p.id) ? 'aan' : ''}`} onClick={() => wissel(p.id)}>
              <circle cx={p.x} cy={p.y} r="26" fill="transparent" />
              <circle cx={p.x} cy={p.y} r="11" className="k-stip" />
              <circle cx={p.x} cy={p.y} r="4.5" className="k-lens" />
            </g>
          ))}
        </svg>

        <div className="planner-bericht">
          <p className="bericht" aria-live="polite">{bericht}</p>
          <a className="btn" href={whatsapp(bericht)} target="_blank" rel="noopener noreferrer">Stuur dit via WhatsApp</a>
          <p className="klein">Dit is een schets, geen offerte. Een camera mag zo min mogelijk van de straat en de buren filmen. Vraag Abdullah naar de beste hoek.</p>
        </div>
      </div>
    </section>
  )
}
