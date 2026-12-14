import { Button, Card, InfoBox, Tag } from '../../components'
import './Home.css'

const steps = [
  'Wesprzeć wybraną zbiórkę',
  'Sprawdzić, które zwierzę pasuje do Ciebie',
  'Porównać dokładnie dwa zwierzęta',
  'Wysłać ankietę i umówić spacer zapoznawczy',
]

const tasks = [
  {
    icon: '♡', peach: true, title: 'Wsparcie leczenia', to: '/zbiorki', action: 'Otwórz zbiórki',
    text: 'Wybierz zbiórkę, wskaż kwotę i przejdź przez symulację wpłaty z potwierdzeniem.',
  },
  {
    icon: '✦', title: 'Dopasowanie', to: '/dopasowanie', action: 'Rozpocznij dopasowanie',
    text: 'Odpowiedz na cztery krótkie pytania i zobacz, które zwierzęta najlepiej pasują do Twojego domu.',
  },
  {
    icon: '▦', title: 'Porównanie zwierząt', to: '/zwierzeta', action: 'Otwórz katalog',
    text: 'Przeglądaj katalog, filtruj wyniki i porównaj dwie wybrane kandydatury.',
  },
  {
    icon: '✎', peach: true, title: 'Ankieta adopcyjna', to: '/zwierzeta/reks', action: 'Przejdź do profilu Reksa',
    text: 'Otwórz profil dostępnego zwierzęcia i przejdź przez formularz krok po kroku.',
  },
]

export default function Home() {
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
            <p className="eyebrow">Cztery kluczowe możliwości</p>
            <h2 className="home-title">Pierwsza wersja Adoptly</h2>
          </div>
          <Tag>Prototyp do testów</Tag>
        </div>
        <div className="home-grid">
          {tasks.map((task, i) => (
            <Card key={task.title} className="task-card">
              <span className={task.peach ? 'task-icon task-icon-peach' : 'task-icon'}>{task.icon}</span>
              <small>ZADANIE 0{i + 1}</small>
              <h3>{task.title}</h3>
              <p>{task.text}</p>
              <Button to={task.to} variant="secondary" full>
                {task.action}
              </Button>
            </Card>
          ))}
        </div>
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
