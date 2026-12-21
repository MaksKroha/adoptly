import { Button, Card, InfoBox, Tag } from '../../components'
import { findAnimal } from '../../data.js'
import { useStore } from '../../store.jsx'
import './Home.css'

const steps = [
  'Wesprzeć wybraną zbiórkę',
  'Sprawdzić, które zwierzę pasuje do Ciebie',
  'Porównać dokładnie dwa zwierzęta',
  'Wysłać ankietę i umówić spacer zapoznawczy',
]

export default function Home() {
  const { recentlyViewed } = useStore()
  const viewedAnimals = (recentlyViewed || []).map((id) => findAnimal(id)).filter(Boolean)

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Razem pomagamy znaleźć dom</p>
            <h1>
              Blisko zwierząt.
              <br />
              Prosto do adopcji.
            </h1>
            <p className="hero-text">
              Znajdź zwierzę dopasowane do swojej rodziny, porównaj jego cechy lub wesprzyj konkretne leczenie.
              Adoptly łączy te działania w jednym miejscu.
            </p>
            <div className="row">
              <Button to="/zwierzeta" variant="peach">Poznaj zwierzęta</Button>
              <Button to="/zbiorki" variant="secondary">Zobacz zbiórki</Button>
            </div>
          </div>
          <div className="hero-box">
            <h2>Co możesz zrobić?</h2>
            <ol>
              {steps.map((step, i) => (
                <li key={step}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="stack home-tasks">
        <div className="row-between">
          <div>
            <p className="eyebrow">Twoja historia przeglądania</p>
            <h2 className="home-title">Ostatnio przeglądane zwierzęta</h2>
          </div>
          <Tag>{viewedAnimals.length > 0 ? `Historia: ${viewedAnimals.length}` : 'Brak historii'}</Tag>
        </div>

        {viewedAnimals.length === 0 ? (
          <Card className="task-card">
            <h3>Nie przeglądałeś jeszcze żadnych profili</h3>
            <p>Otwórz katalog i kliknij wybranego zwierzaka, aby szybko wrócić do niego ze strony głównej.</p>
            <Button to="/zwierzeta" variant="secondary">Przejdź do katalogu</Button>
          </Card>
        ) : (
          <div className="home-grid">
            {viewedAnimals.map((animal, i) => (
              <Card key={animal.id} className="task-card">
                <img
                  src={animal.image}
                  alt={`Ilustracja zwierzęcia ${animal.name}`}
                  style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '10px' }}
                />
                <small>OSTATNIO 0{i + 1}</small>
                <h3>{animal.name}</h3>
                <p>{animal.age} · {animal.status}</p>
                <Button to={`/zwierzeta/${animal.id}`} variant="secondary" full>
                  Zobacz profil
                </Button>
              </Card>
            ))}
          </div>
        )}

        <InfoBox>
          <p>
            <strong>Etap projektu:</strong> to interaktywny prototyp niskiej wierności. Płatności, wysyłka ankiety,
            decyzje schroniska, rezerwacje spacerów i powiadomienia działają wyłącznie w trybie demonstracyjnym.
          </p>
        </InfoBox>
      </section>
    </>
  )
}