import { useState } from 'react'
import { Button, Card, ChoiceButton, FormField, FundraiserCard, MessageCard, PageHeader } from '../../components'
import { collected, fundraisers } from '../../data.js'
import { useStore } from '../../store.jsx'
import './Fundraisers.css'

const sorts = [
  ['all', 'Wszystkie'],
  ['urgent', 'Pilne'],
  ['closest', 'Najbliżej celu'],
]

const speciesOptions = [
  { value: 'all', label: 'Wszystkie' },
  { value: 'pies', label: 'Psy' },
  { value: 'kot', label: 'Koty' },
]

export default function Fundraisers() {
  const { donations } = useStore()
  const [sort, setSort] = useState('all')
  const [species, setSpecies] = useState('all')

  let list = fundraisers
    .map((f) => ({ ...f, collected: collected(f, donations) }))
    .filter((f) => species === 'all' || f.species === species)
  if (sort === 'urgent') list = list.filter((f) => f.urgent)
  if (sort === 'closest') list.sort((a, b) => b.collected / b.goal - a.collected / a.goal)

  const clearFilters = () => {
    setSort('all')
    setSpecies('all')
  }

  return (
    <>
      <PageHeader
        title="Zbiórki na leczenie zwierząt"
        description="Wybierz potrzebę, sprawdź cel i zdecyduj, które zwierzę chcesz wesprzeć."
        crumbs={[{ label: 'Zbiórki' }]}
      />
      <div className="stack">
        <Card className="row-between toolbar">
          <div>
            <strong>Przeglądaj zbiórki</strong>
            <p className="muted">Sortuj i zawężaj wyniki według potrzeb.</p>
          </div>
          <div className="row">
            {sorts.map(([value, label]) => (
              <ChoiceButton key={value} selected={sort === value} onClick={() => setSort(value)}>
                {label}
              </ChoiceButton>
            ))}
          </div>
          <FormField
            label="Gatunek"
            options={speciesOptions}
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
          />
        </Card>

        {list.length > 0 ? (
          <div className="grid-3">
            {list.map((f) => (
              <FundraiserCard
                key={f.id}
                {...f}
                tag={f.urgent ? 'Pilna' : 'Standardowa'}
                tagTone={f.urgent ? 'peach' : 'gray'}
                to={`/zbiorki/${f.id}`}
              />
            ))}
          </div>
        ) : (
          <MessageCard
            title="Nie znaleziono zbiórek"
            actions={<Button variant="secondary" onClick={clearFilters}>Wyczyść filtry</Button>}
          >
            <p>Zmień filtry, aby zobaczyć dostępne cele.</p>
          </MessageCard>
        )}
      </div>
    </>
  )
}
