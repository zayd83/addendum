export type ProductSpec = {
  label: string
  value: string
}

export type ProductCategory = 'alarm' | 'camera'

export type Product = {
  slug: string
  name: string
  priceEuros: number
  title: string            // gewone naam, voor op de kaart
  shortDescription: string
  longDescription: string
  specs: ProductSpec[]
  image: string
  alt: string
  category: ProductCategory
}

export const products: Product[] = [
  {
    slug: 'ajax-hub-2',
    name: 'Ajax Hub 2 Beveiligingspakket',
    title: 'Draadloos alarm',
    priceEuros: 370,
    shortDescription: 'Draadloos alarm voor huis of zaak. Kan met een simkaart doorwerken als het internet uitvalt.',
    longDescription: `De Ajax Hub 2 is de centrale van een draadloos alarm. Melders, sirene en bedienpaneel praten er draadloos en versleuteld mee, dus er hoeven geen kabels door uw huis of zaak.

De centrale zit met een kabel op uw internet en heeft plek voor twee simkaarten. Zit er een simkaart in, dan gaat de melding bij een internetstoring via het mobiele netwerk. U zet het alarm aan en uit met de Ajax-app op uw telefoon. Daar ziet u ook per melder of alles in orde is.

Abdullah stelt alles in en legt uit hoe het werkt, zodat u er meteen mee uit de voeten kunt.`,
    specs: [
      { label: 'Communicatie',      value: 'Internetkabel + 2 simkaarten' },
      { label: 'Draadloos bereik',  value: 'Tot 2.000 m (open terrein)' },
      { label: 'Max. apparaten',    value: '100 apparaten per centrale' },
      { label: 'Back-up batterij',  value: 'Tot 15 of 16 uur, afhankelijk van de uitvoering' },
      { label: 'Bediening',         value: 'Ajax-app (iOS & Android)' },
      { label: 'Protocol',          value: 'Jeweller, 868 MHz, versleuteld' },
      { label: 'Sabotagebeveiliging', value: 'Ingebouwde tamper, versleutelde communicatie' },
    ],
    image: '/products/ajax-hub-2.webp',
    alt: 'Ajax Hub 2 draadloos beveiligingspakket, centrale hub voor alarm en detectoren',
    category: 'alarm',
  },
  {
    slug: 'dahua-hdw2849',
    name: 'Dahua IPC-HDW2849TM-2-IL',
    title: '4K-camera, kleur in het donker',
    priceEuros: 180,
    shortDescription: 'Scherp 4K-beeld, ook ’s nachts in kleur. Herkent mensen en voertuigen.',
    longDescription: `De Dahua IPC-HDW2849TM-2-IL filmt in 8MP (4K). In het donker kiest de camera uit twee soorten licht: infrarood, dat u niet ziet, of warm wit licht voor beeld in kleur.

De camera herkent mensen en voertuigen. Een bewegende tak of een kat geeft daardoor minder snel een melding op uw telefoon.

Stroom en beeld gaan door één netwerkkabel. De behuizing is water- en stofdicht (IP67).`,
    specs: [
      { label: 'Resolutie',         value: '8MP (3840 × 2160 / 4K UHD)' },
      { label: 'Verlichting',       value: 'IR 30m + Warm licht 30m (Dual Light)' },
      { label: 'Lens',              value: '2,8 mm, ongeveer 110° breed' },
      { label: 'Codering',          value: 'H.265+ / H.265 / H.264+' },
      { label: 'Herkenning',       value: 'SMD Plus, herkent mens en voertuig' },
      { label: 'Stroomtoevoer',     value: 'PoE IEEE 802.3af (max. 10 W)' },
      { label: 'Bescherming',       value: 'IP67, water- en stofdicht' },
      { label: 'Montagetype',       value: 'Opbouw, op wand of plafond' },
    ],
    image: '/products/dahua-hdw2849.webp',
    alt: 'Dahua IPC-HDW2849TM-2-IL 8MP full-color beveiligingscamera met dual light technologie',
    category: 'camera',
  },
  {
    slug: 'dahua-pdw3849',
    name: 'Dahua IPC-PDW3849P 180° Duallens',
    title: '180°-camera met twee lenzen',
    priceEuros: 360,
    shortDescription: 'Eén camera die de hele gevel ziet. Met licht, geluid en een microfoon.',
    longDescription: `De Dahua IPC-PDW3849P heeft twee lenzen van 4MP, die samen één beeld van 180° maken. Handig bij een lange gevel, een parkeerplaats of een winkel, waar u anders twee camera’s ophangt.

Komt er iemand in een gebied dat u zelf kiest, dan kan de camera waarschuwen met rood en blauw licht en met geluid.

Er zitten een microfoon en een speaker in. Vanuit de app praat u dus met wie er voor de deur staat.`,
    specs: [
      { label: 'Resolutie',         value: '2× 4MP sensor (totaal 8MP panorama)' },
      { label: 'Kijkhoek',          value: '180° breed, 86° hoog' },
      { label: 'Technologie',       value: 'TiOC: kleur, waarschuwingslicht en geluid' },
      { label: 'Audio',             value: 'Ingebouwde microfoon + speaker (2-richtings)' },
      { label: 'Codering',          value: 'H.265+ / H.264+' },
      { label: 'Stroomtoevoer',     value: 'PoE IEEE 802.3af/at' },
      { label: 'Bescherming',       value: 'IP67, water- en stofdicht' },
      { label: 'Herkenning',       value: 'SMD, herkent mens en voertuig' },
    ],
    image: '/products/dahua-pdw3849.webp',
    alt: 'Dahua IPC-PDW3849P 180 graden panorama beveiligingscamera met duallens en TiOC',
    category: 'camera',
  },
  {
    slug: 'hikvision-ds2cd2343',
    name: 'Hikvision DS-2CD2343G2-IU 4MP',
    title: 'Compacte camera met microfoon',
    priceEuros: 180,
    shortDescription: 'Compacte camera met microfoon. Herkent mensen en voertuigen.',
    longDescription: `De Hikvision DS-2CD2343G2-IU is een compacte 4MP-camera uit de AcuSense-serie. Hij herkent mensen en voertuigen, zodat regen, takken en dieren minder snel een melding geven.

Er zit een microfoon in. De camera kan goed tegen tegenlicht, bijvoorbeeld bij een deur waar de zon op staat.

In het donker ziet hij tot 30 meter ver, in zwart-wit. De behuizing is water- en stofdicht (IP67), dus hij kan binnen en buiten hangen.`,
    specs: [
      { label: 'Resolutie',         value: '4MP (2688 × 1520)' },
      { label: 'Nachtzicht',        value: 'Tot 30 m, zwart-wit' },
      { label: 'Lens',              value: '2,8 mm, ongeveer 103° breed' },
      { label: 'Herkenning',       value: 'AcuSense, herkent mens en voertuig' },
      { label: 'Audio',             value: 'Ingebouwde microfoon' },
      { label: 'WDR',               value: '120 dB Wide Dynamic Range' },
      { label: 'Codering',          value: 'H.265+ / H.265 / H.264+' },
      { label: 'Stroomtoevoer',     value: 'PoE IEEE 802.3af' },
      { label: 'Bescherming',       value: 'IP67, water- en stofdicht' },
    ],
    image: '/products/hikvision-ds2cd2343.webp',
    alt: 'Hikvision DS-2CD2343G2-IU 4MP AcuSense Turret beveiligingscamera met microfoon',
    category: 'camera',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getOtherProducts(slug: string): Product[] {
  return products.filter((p) => p.slug !== slug)
}
