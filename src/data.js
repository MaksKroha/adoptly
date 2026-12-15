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
]

export const findAnimal = (id) => animals.find((animal) => animal.id === id)

// Animals
export const sizeLabel = { maly: 'Mały', sredni: 'Średni', duzy: 'Duży' }
export const yesNo = (value) => (value === 'tak' ? 'Tak' : 'Nie')
export const petMeta = (a) => `${a.species === 'kot' ? 'Kot' : 'Pies'} · ${sizeLabel[a.size]} · ${a.age}`
export const animalTone = (a) => (a.available ? 'mint' : 'alert')
