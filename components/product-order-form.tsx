'use client'

import { useState } from 'react'
import { whatsapp } from '@/lib/site'
import type { Product } from '@/lib/products'

export function ProductOrderForm({ product }: { product: Product }) {
  const [naam, setNaam] = useState('')
  const [plaats, setPlaats] = useState('')
  const [aantal, setAantal] = useState(1)
  const [installatie, setInstallatie] = useState(true)

  const bericht = [
    `Hallo Abdullah, ik wil graag ${aantal}x ${product.name} bestellen (€ ${product.priceEuros} per stuk).`,
    installatie ? 'Graag met installatie.' : 'Zonder installatie.',
    plaats.trim() && `Plaats: ${plaats.trim()}.`,
    naam.trim() && `Naam: ${naam.trim()}.`,
  ].filter(Boolean).join(' ')

  return (
    <div className="bestel">
      <div className="veld-rij">
        <label className="veld"><span>Naam</span><input type="text" autoComplete="name" value={naam} onChange={(e) => setNaam(e.target.value)} /></label>
        <label className="veld"><span>Plaats</span><input type="text" autoComplete="address-level2" value={plaats} onChange={(e) => setPlaats(e.target.value)} /></label>
      </div>
      <div className="veld-rij">
        <div className="veld">
          <span id="aantal-label">Aantal</span>
          <div className="teller" role="group" aria-labelledby="aantal-label">
            <button type="button" onClick={() => setAantal(Math.max(1, aantal - 1))} aria-label="Eén minder">−</button>
            <output aria-live="polite">{aantal}</output>
            <button type="button" onClick={() => setAantal(Math.min(20, aantal + 1))} aria-label="Eén meer">+</button>
          </div>
        </div>
        <label className="keuze"><input type="checkbox" checked={installatie} onChange={() => setInstallatie(!installatie)} /><span>Met installatie</span></label>
      </div>
      <p className="bericht">{bericht}</p>
      <a className="btn" href={whatsapp(bericht)} target="_blank" rel="noopener noreferrer">Stuur bestelling via WhatsApp</a>
      <p className="klein">U betaalt nu nog niets. De bestelling staat pas vast als Abdullah de prijs en de afspraak heeft bevestigd.</p>
    </div>
  )
}
