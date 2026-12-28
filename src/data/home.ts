import breakfast from '../assets/1284.jpg'
import butter from '../assets/24835242_xxl.jpg'
import gift from '../assets/cadeaubon.png'
import shellfish from '../assets/fresh-quahogs-chatham-cape-cod.jpg'
import herbs from '../assets/Lander_kopbanner reserveren 2.jpg'
import garden from '../assets/landerhuys-garden.jpg'
import dinnerDance from '../assets/Landerhuys_dinner_dance_feb_27.jpg'
import breakfastFish from '../assets/Landerhuys_ontbijt_visdag.png'
import suggestions from '../assets/Landerhuys_suggesties oktober 26.jpg'

export interface Destination { label: string, href: string }
export const business = {
  name: 'Het Landerhuys',
  telephone: '+32 11 28 31 00',
  email: 'info@landerhuys.be',
  phoneHref: 'tel:+3211283100',
  street: 'Kampweg 65',
  locality: '3582 Stal - Koersel',
  vat: 'BE0661.967.491',
  directions: 'https://www.google.com/maps/search/?api=1&query=%22het%20Landerhuys%2C%20Kampweg%2065%2C%203582%20Stal%20-%20Koersel%2C%20Belgium%22',
}
export const links = {
  reservation: '/contact',
  specials: '/over',
  gift: '/menu',
  jobs: '/vacatures',
  giftShop: 'https://giftcards.easybooker.be/landerhuys/783',
  menu: '/onewebmedia/kaart-landerhuys.pdf',
  wine: '/onewebmedia/kaart-landerhuys.pdf',
}
export const navigation: Destination[] = [
  { label: 'Home', href: '/' },
  { label: 'Reserveren', href: links.reservation },
  { label: 'Specials', href: links.specials },
  { label: 'Cadeaubon', href: links.gift },
  { label: 'Vacatures', href: links.jobs },
]
export const copy = {
  siteDescription: 'Het Landerhuys is een grand café met restaurant, orangerie en terras in Stal-Koersel. Seizoensgerechten, wijnen, ontbijtbuffet op zondag. Reserveer online.',
  introHeading: 'Ons restaurant',
  intro: [
    'Onze gerechten zijn een weerspiegeling van de ingrediënten en de verhalen die deze creaties vertellen. Wij nodigen u uit om deze culinaire reis met ons te delen.',
    'Ervaar hoe goed eten bedoeld is, met selecties van de beste ingrediënten en met seizoensgebonden fruit en groenten.',
  ],
  menuHeading: 'Ons menu - klik hier',
  menu: ['Genieten van ons uitgebreide menu met veel keuze, wij koken graag voor u.', 'Laat uw smaakpapillen verwennen door een gezellige sfeer in ons restaurant.'],
  wineHeading: 'Een wijntje erbij - klik hier',
  wine: ['Wij verwennen u met een breed scala aan wijnen om van te genieten.', 'Ontdek onze uitgebreide selectie!'],
  reservationHeading: 'Een tafel reserveren',
  reservation: 'Reserveer gemakkelijk voor een heerlijke culinaire ervaring. Geniet van onze smaakvolle gerechten en suggesties in ons restaurant, orangerie of op het terras.',
  payment: ['BIJ ONS BETAAL JE VEILIG, SNEL EN EENVOUDIG MET JE SMARTPHONE!', 'SCAN DE QR CODE, BEVESTIG EN KLAAR.'],
  hoursHeading: 'Openingstijden',
  hours: ['woe. - don. - vrij - zat. vanaf 11u30', 'zondag vanaf 8u30', 'maandag & dinsdag gesloten'],
  kitchen: 'keuken doorlopend open tot 21u',
}
export const photography = {
  garden,
  herbs,
  shellfish,
  breakfast,
  butter,
  gift,
}
export const promotions = [
  {
    id: 'dinner-dance',
    image: dinnerDance,
    original: '/promotions/dinner-dance-februari-2027.jpg',
    title: 'Dinner & Dance met Gary Gielen & Friends',
    alt: 'Dinner & Dance op zaterdag 6 februari 2027 met Gary Gielen & Friends. De volledige inhoud staat ook onder de afbeelding.',
    transcript: [
      'Het Landerhuys',
      'We\'re back!',
      'Dinner & Dance',
      'Zaterdag 6 februari 2027',
      'Gary Gielen & Friends',
      'with special guest',
      'Buffet & live entertainment',
      '€49 p.p. | excl. dranken',
      'Reserveren: 011 28 31 00',
      'info@landerhuys.be',
      'Kampweg 65 | 3582 Stal-Koersel',
    ],
  },
  {
    id: 'suggesties',
    image: suggestions,
    original: '/promotions/suggesties-oktober-2026.jpg',
    title: 'wild van Het Landerhuys',
    alt: 'Suggesties: wild van Het Landerhuys. De volledige inhoud staat ook onder de afbeelding.',
    transcript: [
      'wild van Het Landerhuys',
      'suggesties',
      'Hertenfilet | €35.60',
      'sausje van oude port',
      'Hertenstoofpotje | €28.70',
      'peperkoekaroma | winterse garnituur',
      'Caldeirada | €34.60',
      'Portugees visstoofpotje',
      'Paccheri | €23.90',
      'knapperige groentjes | pesto | veggie',
      'Kampweg 65 | B-3582 Stal-Koersel',
      't 011/28 31 00 | www.landerhuys.be',
      'vraag naar onze kadobon',
    ],
  },
  {
    id: 'ontbijt-visdag',
    image: breakfastFish,
    original: '/promotions/ontbijt-visdag.png',
    title: 'Ontbijtbuffet Royal in Het Landerhuys',
    alt: 'Elke zondag ontbijtbuffet Royal en vrijdag visdag. De volledige inhoud staat ook onder de afbeelding.',
    transcript: [
      'Elke zondag Ontbijtbuffet Royal',
      '€27.50 pp',
      'INCL glaasje bubbels, warme dranken, water en vers fruitsap',
      '8:30 - 11:00',
      'Reserveren is verplicht',
      'Vrijdag visdag',
      'Vismenu | €26.90',
      'Soep - hoofdgerecht vis - dessert',
      'Visschotel | €22.90',
      'Enkel hoofdgerecht',
      '+32 11 28 31 00 | www.Landerhuys.be',
    ],
  },
]
export const additionalLinks = [
  {
    label: 'Ontbijtbuffet Royal in Het Landerhuys',
    href: links.specials,
    image: breakfast,
    alt: 'Croissants, fruit en ontbijtgranen',
  },
  {
    label: 'Onze cadeaubonnen',
    href: links.gift,
    image: gift,
    alt: 'De cadeaubonnen van Het Landerhuys',
  },
  {
    label: 'Vacatures',
    href: links.jobs,
    image: shellfish,
    alt: 'Detail van verse schelpdieren',
  },
]
