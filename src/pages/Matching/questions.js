// Matching wizard: steps, their questions and the score of one animal against the answers

export const STEPS = ['Kogo szukasz?', 'Twój dom', 'Domownicy', 'Styl życia']

// One list per step: [answer key, question, [[value, label], ...]]
export const QUESTIONS = [
  [['species', 'Jakiego zwierzęcia szukasz?', [['pies', 'Pies'], ['kot', 'Kot'], ['dowolny', 'Bez znaczenia']]]],
  [
    ['housing', 'Gdzie mieszkasz?', [['mieszkanie', 'Mieszkanie'], ['dom', 'Dom z ogrodem']]],
    ['size', 'Preferowana wielkość zwierzęcia', [['maly', 'Mały'], ['sredni', 'Średni'], ['duzy', 'Duży'], ['dowolna', 'Bez znaczenia']]],
  ],
  [
    ['children', 'Czy w domu mieszkają dzieci?', [['tak', 'Tak'], ['nie', 'Nie']]],
    ['otherPets', 'Czy w domu są inne zwierzęta?', [['tak', 'Tak'], ['nie', 'Nie']]],
  ],
  [
    ['hoursAlone', 'Ile godzin dziennie dom jest pusty?', [['0-2', 'Do 2'], ['3-6', '3–6'], ['7+', '7 i więcej']]],
    ['activity', 'Jaki jest Twój poziom aktywności?', [['niska', 'Spokojny'], ['srednia', 'Umiarkowany'], ['wysoka', 'Bardzo aktywny']]],
  ],
]

export const answerLabel = (key, value) => {
  const [, , options] = QUESTIONS.flat().find(([k]) => k === key)
  return options.find(([v]) => v === value)[1]
}

const ACTIVITY = ['niska', 'srednia', 'wysoka']
const ACTIVITY_NAMES = { niska: 'niska', srednia: 'średnia', wysoka: 'wysoka' }
const SIZE_NAMES = { maly: 'mały', sredni: 'średni', duzy: 'duży' }
const HOURS = { '0-2': 2, '3-6': 6, '7+': 8 }

// Four criteria worth 25 points each. Returns { excluded, percent, matches, warnings };
// "excluded" is the reason the animal cannot match at all (wrong species, no children allowed)
export function scoreAnimal(animal, answers) {
  if (answers.species !== 'dowolny' && animal.species !== answers.species) {
    const excluded = `Szukasz ${answers.species === 'kot' ? 'kota' : 'psa'}, a to ${animal.species}.`
    return { excluded }
  }
  if (answers.children === 'tak' && animal.children === 'nie') {
    return { excluded: 'Nie może zamieszkać w domu z dziećmi.' }
  }

  const matches = []
  const warnings = []
  let points = 0
  if (answers.children === 'tak') matches.push('Akceptuje dzieci w domu')

  const size = `Wielkość: ${SIZE_NAMES[animal.size]}`
  if (answers.size === 'dowolna' || answers.size === animal.size) {
    points += 25
    matches.push(size)
  } else {
    warnings.push(`${size} (szukasz: ${SIZE_NAMES[answers.size]})`)
  }

  const gap = Math.abs(ACTIVITY.indexOf(animal.activity) - ACTIVITY.indexOf(answers.activity))
  const activity = `Aktywność: ${ACTIVITY_NAMES[animal.activity]}`
  if (gap === 0) {
    points += 25
    matches.push(`${activity}, jak u Ciebie`)
  } else if (gap === 1) {
    points += 12.5
    warnings.push(`${activity}, nieco inna niż Twoja (dopasowanie częściowe)`)
  } else {
    warnings.push(`${activity}, zupełnie inna niż Twoja`)
  }

  if (HOURS[answers.hoursAlone] <= animal.maxHoursAlone) {
    points += 25
    matches.push(`Może zostać bez opieki do ${animal.maxHoursAlone} h dziennie`)
  } else {
    warnings.push(`Bez opieki najwyżej ${animal.maxHoursAlone} h dziennie, a Twój dom bywa pusty dłużej`)
  }

  if (answers.otherPets === 'nie') {
    points += 25
  } else if (animal.otherAnimals === 'tak') {
    points += 25
    matches.push('Dogaduje się z innymi zwierzętami')
  } else if (animal.otherAnimals === 'nie') {
    warnings.push('Nie powinno mieszkać z innymi zwierzętami')
  } else {
    warnings.push('Brak danych o kontakcie z innymi zwierzętami – zapytaj schronisko')
  }

  // Warnings that do not change the score
  if (answers.housing === 'mieszkanie' && animal.species === 'pies' && animal.size === 'duzy') {
    warnings.push('Duży pies w mieszkaniu – zaplanuj codzienne, długie spacery')
  }
  if (!animal.available) warnings.push(`Status adopcji: ${animal.status.toLowerCase()}`)

  return { excluded: null, percent: Math.round(points), matches, warnings }
}
