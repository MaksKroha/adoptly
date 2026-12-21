import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, CompareTray, MatchDetails, MessageCard, Notice, PageHeader, PetCard, Tag } from '../../components'
import { animals, animalTone, findAnimal, petMeta } from '../../data.js'
import { useStore } from '../../store.jsx'
import { answerLabel, scoreAnimal } from '../Matching/questions.js'
import './MatchResults.css'

const summary = [
  ['Gatunek', 'species'], ['Dom', 'housing'], ['Wielkość', 'size'], ['Dzieci', 'children'],
  ['Inne zwierzęta', 'otherPets'], ['Dom pusty', 'hoursAlone'], ['Aktywność', 'activity'],
]

export default function MatchResults() {
  const { matching, comparison, toggleCompare, update } = useStore()
  const navigate = useNavigate()

  const header = (
    <PageHeader
      title="Twoje dopasowania"
      description="Wynik procentowy to podpowiedź na podstawie Twoich odpowiedzi. Ostateczną decyzję podejmujesz razem ze schroniskiem."
      crumbs={[{ label: 'Dopasowanie', to: '/dopasowanie' }, { label: 'Wyniki' }]}
    />
  )

  if (!matching) {
    return (
      <>
        {header}
        <MessageCard title="Najpierw odpowiedz na pytania" actions={<Button to="/dopasowanie">Rozpocznij dopasowanie</Button>}>
          <p>Wyniki pojawią się po uzupełnieniu wszystkich czterech kroków dopasowania.</p>
        </MessageCard>
      </>
    )
  }

  const results = animals
    .map((animal) => ({ animal, ...scoreAnimal(animal, matching) }))
    .sort((a, b) => (b.percent || 0) - (a.percent || 0))
  const matched = results.filter((r) => !r.excluded)
  const available = matched.filter((r) => r.animal.available)
  const unavailable = matched.filter((r) => !r.animal.available)
  const excluded = results.filter((r) => r.excluded)

  const card = ({ animal: a, percent, matches, warnings }) => (
    <PetCard
      key={a.id}
      image={a.image}
      name={a.name}
      status={a.status}
      statusTone={animalTone(a)}
      meta={petMeta(a)}
      description={null}
      to={`/zwierzeta/${a.id}`}
      compared={comparison.includes(a.id)}
      compareDisabled={!comparison.includes(a.id) && comparison.length === 2}
      onCompare={() => toggleCompare(a.id)}
    >
      {a.adopted && (
        <Notice tone="warning">
          {a.name} znalazł już nowy dom i został adoptowany. Zobacz podobne zwierzęta dostępne powyżej.
        </Notice>
      )}
      <MatchDetails score={percent} matches={matches} warnings={warnings} />
    </PetCard>
  )

  return (
    <>
      {header}
      <div className="stack">
        <Card className="row-between answers">
          <div>
            <strong>Twoje odpowiedzi</strong>
            <div className="row answers-tags">
              {summary.map(([label, key]) => (
                <Tag key={key} tone="gray">
                  {label}: {answerLabel(key, matching[key])}
                  {key === 'hoursAlone' && ' h'}
                </Tag>
              ))}
            </div>
          </div>
          <Button small variant="secondary" to="/dopasowanie">Zmień odpowiedzi</Button>
        </Card>

        {matched.length > 0 ? (
          <>
            <CompareTray
              selected={comparison.map((id) => findAnimal(id).name)}
              onClear={() => update({ comparison: [] })}
              onCompare={() => navigate('/porownanie')}
            />
            <div className="row-between">
              <h2 className="section-title">Dostępne do adopcji</h2>
              <span className="muted">Pasujące zwierzęta: {matched.length}</span>
            </div>
            {available.length > 0 ? (
              <div className="grid-2">{available.map(card)}</div>
            ) : (
              <p className="muted">Żadne z pasujących zwierząt nie jest teraz dostępne do adopcji.</p>
            )}
            {unavailable.length > 0 && (
              <>
                <h2 className="section-title">Obecnie niedostępne / Adoptowane</h2>
                <div className="grid-2">{unavailable.map(card)}</div>
              </>
            )}
          </>
        ) : (
          <MessageCard
            title="Brak pasujących zwierząt"
            actions={
              <>
                <Button to="/dopasowanie">Zmień odpowiedzi</Button>
                <Button to="/zwierzeta" variant="secondary">Przeglądaj cały katalog</Button>
              </>
            }
          >
            <p>
              Żadne zwierzę nie spełnia warunków koniecznych, czyli wybranego gatunku lub zgody na dzieci w domu. Zmień
              odpowiedzi albo przejrzyj cały katalog.
            </p>
          </MessageCard>
        )}

        {excluded.length > 0 && (
          <Card className="excluded">
            <details>
              <summary>Niepasujące ({excluded.length})</summary>
              <ul>
                {excluded.map(({ animal, excluded: reason }) => (
                  <li key={animal.id}>
                    <Link to={`/zwierzeta/${animal.id}`}>{animal.name}</Link> – {reason}
                  </li>
                ))}
              </ul>
            </details>
          </Card>
        )}

        <div className="actions">
          <Button to="/" variant="secondary">Wróć na ekran główny</Button>
        </div>
      </div>
    </>
  )
}