// Alle bedrijfsgegevens op één plek. Is iets null, dan toont de site er niets over.
export const site = {
  name: 'Addendum Networks & Security',
  url: 'https://www.addendum-service.nl',
  phoneDisplay: '06 24 78 28 34',
  phoneIntl: '+31624782834',
  email: null as string | null, // TODO: juiste mailadres van Abdullah
  kvk: null as string | null,   // TODO: KVK-nummer van Abdullah
}

export function whatsapp(text = 'Hallo Abdullah, ik heb een vraag.') {
  return `https://wa.me/${site.phoneIntl.slice(1)}?text=${encodeURIComponent(text)}`
}
