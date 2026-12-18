/** All copy, prices and photos in one place (taken from the venue's current site and PDFs). */
export const CONTACT = {
  phone: '511 161 236',
  tel: 'tel:+48511161236',
  email: 'podjesionami@gmail.com',
  address: 'ul. Lubelska 1c, Nisko',
  bookingUrl: 'https://zajazd-podjesionami.pl/rezerwacje/',
}

export const NAV = [
  { label: 'O zajeździe', href: '#o-nas' },
  { label: 'Przyjęcia', href: '#przyjecia' },
  { label: 'Restauracja', href: '#menu' },
  { label: 'Noclegi', href: '#noclegi' },
  { label: 'Kontakt', href: '#kontakt' },
]

export const HERO = {
  eyebrow: 'Zajazd · Restauracja · Noclegi · Nisko',
  lines: ['POD', 'JESIONAMI'],
  image: 'img/hero.jpg',
  cta: 'Zaplanuj przyjęcie',
}

/** Strings are words, objects are round inline photos. */
export const STATEMENT: (string | { img: string; alt: string })[][] = [
  ['SMACZNIE', { img: 'img/stol.jpg', alt: 'Stół wiejski' }, 'ŚWIĘTUJEMY'],
  ['I', 'SPOKOJNIE', { img: 'img/aerial.jpg', alt: 'Zajazd z lotu ptaka' }, 'NOCUJEMY'],
  ['W', 'NISKU'],
]

export const FACTS = {
  eyebrow: 'Zajazd Pod Jesionami',
  title: ['Krótko', 'o nas'],
  text:
    'Rodzinny zajazd przy ul. Lubelskiej w Nisku: restauracja z domową kuchnią, sale na wesela, komunie, chrzciny i jubileusze oraz pokoje dla gości — także dla tych, którzy przyjeżdżają rowerem szlakiem Green Velo.',
  rows: [
    ['Przyjęcia', 'od 200 zł / os.'],
    ['Wesela', 'od 260 zł / os.'],
    ['Noclegi', '25 miejsc'],
    ['Pokoje', '1- i 2-osobowe'],
    ['Płatność', 'karta Visa, Mastercard'],
  ],
  image: 'img/pion.jpg',
}

export interface Party {
  id: string
  name: string
  price: number
  image: string
  lead: string
  menu: string[]
  note: string
}

export const PARTIES: Party[] = [
  {
    id: 'wesele',
    name: 'Wesele',
    price: 260,
    image: 'img/wesele.jpg',
    lead: 'Cztery dania ciepłe, przystawki, chlebek weselny i napoje bez ograniczeń.',
    menu: [
      'Rosół z makaronem lub zupa krem',
      'Kotlet schabowy zapiekany, zrazy z grzybami, schab faszerowany',
      'II danie: de volaille, filet po parysku, szaszłyk drobiowy',
      'III danie: flaczki, strogonoff, bogracz, wołowina po burgundzku',
      'IV danie: barszcz czerwony, barszcz biały, krem czosnkowa',
      'Śledzie, pstrąg faszerowany, galaretki, sałatki, wędliny',
    ],
    note: 'W cenie sala, obsługa, sprzątanie, dekoracje i pokój dla Nowożeńców. Pokoje dla gości 125 zł / os.',
  },
  {
    id: 'komunia',
    name: 'Komunia',
    price: 200,
    image: 'img/komunia.jpg',
    lead: 'Obiad, deser lodowy, druga ciepła zupa i 5 przystawek do wyboru.',
    menu: [
      'Rosół z makaronem',
      'Kotlet de volaille, schabowy lub schab nadziewany',
      'Lody z owocami i bitą śmietaną',
      'Gulaszowa, flaki lub barszcz z uszkami',
      'Dla dzieci: nuggetsy, frytki, pierogi ruskie, naleśnik z Nutellą',
    ],
    note: 'We własnym zakresie: ciasto i tort.',
  },
  {
    id: 'chrzciny',
    name: 'Chrzciny',
    price: 200,
    image: 'img/chrzciny.jpg',
    lead: 'Rosół, sześć dań głównych do wyboru, druga zupa i przystawki.',
    menu: [
      'Rosół z makaronem',
      'Schab nadziewany, schabowy z pieczarkami, filet po parysku',
      'Flaki, gulaszowa, barszcz z uszkami lub krem pomidorowy',
      '6 przystawek: śledź po japońsku, ryba po grecku, galaretki, sałatki',
      'Ciasto, owoce, kawa, herbata, napoje',
    ],
    note: 'We własnym zakresie: tort i alkohol.',
  },
  {
    id: 'jubileusz',
    name: 'Jubileusz',
    price: 200,
    image: 'img/jubileusz.jpg',
    lead: 'Obiad o 17:00, gorąca kolacja o 21:00 i 7 przystawek na stołach.',
    menu: [
      'Zupa: grzybowa, krem selerowa, pomidorowa, rosół lub barszcz',
      'Schab pieczony, de volaille, filet z kaczki w sosie grzybowym',
      '21:00 — węgierska, flaki lub barszcz z uszkami',
      'Śledzie, galaretki, rolada szpinakowa, sałatki, owoce, ciasta',
    ],
    note: 'Kawa, herbata, napoje i soki w cenie.',
  },
]

export interface Dish {
  name: string
  detail?: string
  price: string
}

export const MENU: { id: string; label: string; dishes: Dish[] }[] = [
  {
    id: 'szef',
    label: 'Szef kuchni poleca',
    dishes: [
      { name: 'Karkówka z jelenia w sosie grzybowym', detail: 'kasza gryczana, ćwikła z chrzanem', price: '47' },
      { name: 'Pieczeń z jelenia w borówkach', detail: 'ziemniaki, zestaw surówek', price: '51' },
      { name: 'Karkówka z dzika w sosie jałowcowym', detail: 'ziemniaki, surówka do wyboru', price: '44' },
    ],
  },
  {
    id: 'zupy',
    label: 'Zupy',
    dishes: [
      { name: 'Rosół z makaronem', detail: '300 ml', price: '14' },
      { name: 'Rosół z kołdunami', detail: '300 ml', price: '16' },
      { name: 'Żurek chłopski z kiełbasą i jajkiem', detail: '300 ml', price: '14' },
      { name: 'Flaki wołowe', detail: '300 ml', price: '16' },
      { name: 'Czosnkowa zupa krem', detail: '300 ml', price: '14' },
      { name: 'Barszcz czerwony z uszkami', detail: '300 ml', price: '16' },
    ],
  },
  {
    id: 'obiady',
    label: 'Zestawy obiadowe',
    dishes: [
      { name: 'Kotlet schabowy', detail: 'ziemniaki, kapusta zasmażana', price: '33' },
      { name: 'Polędwiczka wieprzowa po szlachecku', detail: 'sos grzybowy, ziemniaki chrupiące, surówki', price: '38' },
      { name: 'Żeberko duszone', detail: 'w sosie, ziemniaki, bukiet surówek', price: '37' },
      { name: 'Placek po węgiersku', detail: 'z surówkami', price: '26' },
      { name: 'Stek wołowy 200 g', detail: 'ziemniaki chrupiące, surówka', price: '46' },
      { name: 'Golonka pieczona na kapuście', detail: 'za 10 dag', price: '8' },
    ],
  },
  {
    id: 'pierogi',
    label: 'Pierogi i placki',
    dishes: [
      { name: 'Pierogi ruskie ze skwarkami', detail: '450 g', price: '22' },
      { name: 'Pierogi z kapustą i grzybami', detail: '450 g', price: '22' },
      { name: 'Pierogi z mięsem ze skwarkami', detail: '450 g', price: '22' },
      { name: 'Placki ziemniaczane z sosem grzybowym', detail: '400 g', price: '18' },
    ],
  },
  {
    id: 'zakaski',
    label: 'Zakąski',
    dishes: [
      { name: 'Tatar wołowy', detail: '100 g', price: '35' },
      { name: 'Carpaccio z polędwicy wołowej', detail: '100 g', price: '35' },
      { name: 'Śledź w śmietanie', detail: '100 g', price: '16' },
      { name: 'Sałatka z łososiem pieczonym', detail: '200 g', price: '20' },
    ],
  },
  {
    id: 'desery',
    label: 'Desery',
    dishes: [
      { name: 'Naleśnik Suzette z jabłkami', detail: 'sos truskawkowy, lody waniliowe', price: '12' },
      { name: 'Szarlotka z gałką lodów', price: '10' },
      { name: 'Puchar lodowy z owocami', detail: 'z bitą śmietaną', price: '18' },
    ],
  },
]

export const ROOMS = [
  { name: 'Pokój jednoosobowy', count: 5, price: 220, image: 'img/pokoj2.jpg' },
  { name: 'Pokój dwuosobowy', count: 10, price: 320, image: 'img/pokoj.jpg' },
]

export const ROOM_INFO = {
  extraBed: 100,
  includes: ['Łazienka', 'Telewizor', 'Internet', 'Parking', 'Restauracja na miejscu'],
}

export const GREEN_VELO = {
  eyebrow: 'Szlak Green Velo',
  title: 'Nocleg na trasie rowerowej',
  text:
    'Mamy rekomendację MPR — Miejsca Przyjaznego Rowerzystom na Wschodnim Szlaku Rowerowym Green Velo. Po całym dniu w siodle czeka ciepły obiad, prysznic i spokojny pokój, a rano można ruszać dalej.',
  image: 'img/taras.jpg',
}
