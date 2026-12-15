import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, CompareTray, FormField, InfoBox, MessageCard, PageHeader, PetCard } from '../../components'
import { animals, animalTone, findAnimal, petMeta } from '../../data.js'
import { useStore } from '../../store.jsx'
import './Animals.css'

const filters = [
  ['species', 'Gatunek', [['', 'Wszystkie'], ['pies', 'Psy'], ['kot', 'Koty']]],
  ['size', 'Wielkość', [['', 'Dowolna'], ['maly', 'Mały'], ['sredni', 'Średni'], ['duzy', 'Duży']]],
  ['children', 'Toleruje dzieci', [['', 'Bez znaczenia'], ['tak', 'Tak'], ['nie', 'Nie']]],
  ['status', 'Status adopcji', [['', 'Każdy status'], ['dostepny', 'Dostępne'], ['niedostepny', 'W trakcie badań']]],
]

const noFilters = { species: '', size: '', children: '', status: '' }

const matches = (a, f) =>
  (!f.species || a.species === f.species) &&
  (!f.size || a.size === f.size) &&
  (!f.children || a.children === f.children) &&
  (!f.status || a.available === (f.status === 'dostepny'))

export default function Animals() {
  const { comparison, toggleCompare, update } = useStore()
  const [filter, setFilter] = useState(noFilters)
  const navigate = useNavigate()
  const list = animals.filter((a) => matches(a, filter))
  const clearFilters = () => setFilter(noFilters)

  return (
    <>
      <PageHeader
        title="Znajdź swojego towarzysza"
        description="Ustaw kryteria ręcznie i zestaw cechy dwóch wybranych zwierząt."
        crumbs={[{ label: 'Zwierzęta' }]}
      />
      <div className="catalog">
        <Card className="stack filters">
          <h2 className="filters-title">Filtry</h2>
          {filters.map(([key, label, options]) => (
            <FormField
              key={key}
              label={label}
              options={options.map(([value, text]) => ({ value, label: text }))}
              value={filter[key]}
              onChange={(e) => setFilter({ ...filter, [key]: e.target.value })}
            />
          ))}
          <Button variant="secondary" onClick={clearFilters}>Wyczyść filtry</Button>
        </Card>

        <div className="stack">
          <InfoBox tone="peach">
            <p>
              <strong>Nie wiesz, kogo wybrać?</strong> Skorzystaj z dopasowania – cztery krótkie pytania o Twój dom i
              styl życia.
            </p>
            <div>
              <Button small to="/dopasowanie">Skorzystaj z dopasowania</Button>
            </div>
          </InfoBox>
          <CompareTray
            selected={comparison.map((id) => findAnimal(id).name)}
            onClear={() => update({ comparison: [] })}
            onCompare={() => navigate('/porownanie')}
          />
          <div className="row-between">
            <h2 className="section-title">Podopieczni</h2>
            <span className="muted">Wyniki: {list.length}</span>
          </div>
          {list.length > 0 ? (
            <div className="grid-3">
              {list.map((a) => (
                <PetCard
                  key={a.id}
                  image={a.image}
                  name={a.name}
                  status={a.status}
                  statusTone={animalTone(a)}
                  meta={petMeta(a)}
                  description={a.temperament}
                  to={`/zwierzeta/${a.id}`}
                  compared={comparison.includes(a.id)}
                  compareDisabled={!comparison.includes(a.id) && comparison.length === 2}
                  onCompare={() => toggleCompare(a.id)}
                />
              ))}
            </div>
          ) : (
            <MessageCard
              title="Brak wyników"
              actions={<Button variant="secondary" onClick={clearFilters}>Wyczyść filtry</Button>}
            >
              <p>Te kryteria nie wskazują żadnego zwierzęcia. Wyczyść filtry i spróbuj ponownie.</p>
            </MessageCard>
          )}
        </div>
      </div>
    </>
  )
}
