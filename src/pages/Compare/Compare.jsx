import { Button, Card, InfoBox, MessageCard, PageHeader, Tag } from '../../components'
import { animalTone, findAnimal, sizeLabel, yesNo } from '../../data.js'
import { useStore } from '../../store.jsx'
import './Compare.css'

const rows = [
  ['Wielkość', (a) => sizeLabel[a.size]],
  ['Wiek', (a) => a.age],
  ['Toleruje dzieci', (a) => yesNo(a.children)],
  ['Inne zwierzęta', (a) => a.otherAnimals],
  ['Charakter', (a) => a.temperament],
  ['Wymagania', (a) => a.needs],
  ['Status adopcji', (a) => a.status],
]

export default function Compare() {
  const pair = useStore().comparison.map(findAnimal)

  if (pair.length !== 2) {
    return (
      <div className="narrow">
        <MessageCard title="Wybierz dokładnie dwa zwierzęta" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
          <p>Do porównania potrzebne są dwa zaznaczone profile.</p>
        </MessageCard>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Porównanie dwóch zwierząt"
        description="Te same kryteria w równoległych kolumnach ułatwiają świadomy wybór."
        crumbs={[{ label: 'Zwierzęta', to: '/zwierzeta' }, { label: 'Porównanie' }]}
      />
      <div className="stack">
        <Card flush className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Cecha</th>
                {pair.map((a) => (
                  <th scope="col" key={a.id}>
                    <div className="compare-head">
                      <img src={a.image} alt={`Ilustracja ${a.name}`} />
                      <div>
                        {a.name}
                        <br />
                        <Tag tone={animalTone(a)}>{a.status}</Tag>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {pair.map((a) => (
                    <td key={a.id}>{value(a)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <InfoBox title="Status adopcyjny ma znaczenie" tone="peach">
          <p>Zwierzę w trakcie badań może być porównywane, ale nie można rozpocząć jego wniosku adopcyjnego.</p>
        </InfoBox>
        <div className="actions">
          {pair.map((a) => (
            <Button key={a.id} to={`/zwierzeta/${a.id}`} variant={a.available ? 'primary' : 'secondary'}>
              Profil: {a.name}
            </Button>
          ))}
          <Button to="/zwierzeta" variant="secondary">Zmień wybór</Button>
        </div>
      </div>
    </>
  )
}
