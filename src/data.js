// Demo data and small formatting helpers shared by the pages

export const animals = [
  {
    id: 'reks', name: 'Reks', image: '/animals/reks.png', species: 'pies', size: 'duzy', age: '3 lata',
    children: 'tak', otherAnimals: 'tak', status: 'Dostępny', available: true,
    temperament: 'Spokojny, towarzyski', needs: 'Regularne spacery', activity: 'srednia', maxHoursAlone: 6,
    description: 'Reks jest łagodnym psem, który dobrze odnajduje się w rodzinie z dziećmi.',
  },
  {
    id: 'luna', name: 'Luna', image: '/animals/luna.png', species: 'pies', size: 'sredni', age: '2 lata',
    children: 'tak', otherAnimals: 'brak danych', status: 'Dostępna', available: true,
    temperament: 'Ciekawska, energiczna', needs: 'Codzienna aktywność', activity: 'wysoka', maxHoursAlone: 4,
    description: 'Luna lubi wspólne spacery i szuka opiekuna, który zapewni jej ruch.',
  },
  {
    id: 'maks', name: 'Maks', image: '/animals/maks.png', species: 'pies', size: 'duzy', age: '5 lat',
    children: 'nie', otherAnimals: 'nie ustalono', status: 'W trakcie badań', available: false,
    temperament: 'Nieśmiały, wymaga spokoju', needs: 'Wyniki badań weterynaryjnych', activity: 'niska', maxHoursAlone: 6,
    description: 'Maks przechodzi badania. Rozpoczęcie adopcji będzie możliwe po ich zakończeniu.',
  },
  {
    id: 'nela', name: 'Nela', image: '/animals/nela.png', species: 'kot', size: 'maly', age: '1 rok',
    children: 'tak', otherAnimals: 'tak', status: 'Dostępna', available: true,
    temperament: 'Przyjazna, aktywna', needs: 'Spokojny kącik w domu', activity: 'srednia', maxHoursAlone: 8,
    description: 'Nela to towarzyska kotka gotowa do zamieszkania z nowymi opiekunami.',
  },
  {
    id: 'burek', name: 'Burek', image: '/animals/reks.png', species: 'pies', size: 'sredni', age: '4 lata',
    children: 'tak', otherAnimals: 'tak', status: 'Adoptowany', available: false, adopted: true,
    temperament: 'Wesoły, przyjazny', needs: 'Kochający dom (znaleziony!)', activity: 'srednia', maxHoursAlone: 6,
    description: 'Burek znalazł już swoją nową rodzinę i mieszka w domu z ogrodem.',
  },
]

export const fundraisers = [
  {
    id: 'reks', animalId: 'reks', title: 'Leczenie Reksa', image: '/animals/reks.png', species: 'pies', urgent: true,
    description: 'Wsparcie leczenia i rehabilitacji Reksa po zabiegu.', goal: 20000, collected: 12450,
  },
  {
    id: 'nela', animalId: 'nela', title: 'Opieka weterynaryjna Neli', image: '/animals/nela.png', species: 'kot', urgent: false,
    description: 'Badania kontrolne oraz niezbędne leczenie Neli.', goal: 9000, collected: 6300,
  },
  {
    id: 'maks', animalId: 'maks', title: 'Diagnostyka Maksa', image: '/animals/maks.png', species: 'pies', urgent: true,
    description: 'Sfinansowanie badań i konsultacji weterynaryjnych.', goal: 11000, collected: 2700,
  },
]

export const findAnimal = (id) => animals.find((animal) => animal.id === id)
export const findFundraiser = (id) => fundraisers.find((fundraiser) => fundraiser.id === id)

// Animals
export const sizeLabel = { maly: 'Mały', sredni: 'Średni', duzy: 'Duży' }
export const yesNo = (value) => (value === 'tak' ? 'Tak' : 'Nie')
export const petMeta = (a) => `${a.species === 'kot' ? 'Kot' : 'Pies'} · ${sizeLabel[a.size]} · ${a.age}`
export const animalTone = (a) => (a.adopted ? 'gray' : a.available ? 'mint' : 'alert')

// Fundraisers: demo donations from the store are added to the starting amount
export const money = (value) => `${value.toLocaleString('pl-PL')} zł`
export const collected = (fundraiser, donations) => fundraiser.collected + (donations[fundraiser.id] || 0)

// Dates: walk days are stored as Date.toDateString(), e.g. "Tue Nov 24 2026"
const format = (date, options) => new Intl.DateTimeFormat('pl-PL', options).format(new Date(date))
export const shortDate = (date) => format(date, { day: 'numeric', month: 'short' })
export const longDate = (date) => format(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const dateTime = (date) =>
  format(date, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })

// Walks
export const walkRows = (walk) => [
  ['Zwierzę', walk.animalName],
  ['Dzień', longDate(walk.date)],
  ['Godzina', walk.time],
  ['Liczba osób', `${walk.people} ${walk.people === 1 ? 'osoba' : 'osoby'}`],
  ['Miejsce', 'Schronisko Adoptly – adres przykładowy'],
]