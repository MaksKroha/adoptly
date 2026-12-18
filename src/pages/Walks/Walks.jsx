import { useState } from 'react'
import {
  AnimalBox, Button, Card, Checkbox, ChoiceGroup, DetailRow, FormCard, FormField, InfoBox, MessageCard, Modal, Notice,
  PageHeader, Steps, Tag,
} from '../../components'
import { findAnimal, longDate, shortDate, walkRows } from '../../data.js'
import { STATUS, statusTone, useStore } from '../../store.jsx'
import './Walks.css'

const STEPS = [
  { label: 'Ankieta', note: 'Wybierz dostępne zwierzę i wyślij ankietę przedadopcyjną.' },
  { label: 'Akceptacja schroniska', note: 'Schronisko sprawdza wniosek i podejmuje decyzję.' },
  { label: 'Spacer zapoznawczy', note: 'Po akceptacji wybierasz dzień i godzinę spaceru.' },
]

const SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00']
const PEOPLE = [{ value: '', label: 'Wybierz' }, ...['1', '2', '3', '4'].map((n) => ({ value: n, label: n }))]
const emptyForm = { date: '', time: '', people: '', rules: false }

// The next 14 days; today and Mondays (shelter closed) cannot be booked
function nextDays() {
  return Array.from({ length: 14 }, (_, i) => {
    const day = new Date()
    day.setDate(day.getDate() + i)
    const note = i === 0 ? 'dzisiaj' : day.getDay() === 1 ? 'nieczynne' : ''
    return { key: day.toDateString(), day, note }
  })
}

// One demo slot per day is already taken
const busySlot = (date) => SLOTS[new Date(date).getDate() % SLOTS.length]

export default function Walks() {
  const { application: a, walk, update, notify } = useStore()
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(false)
  const [cancelling, setCancelling] = useState(false)
  const [confirmed, setConfirmed] = useState('')

  if (confirmed && walk) {
    return (
      <div className="narrow">
        <MessageCard
          icon="✓"
          tag="Potwierdzenie demonstracyjne"
          title={confirmed}
          actions={
            <>
              <Button to="/moje-konto">Przejdź do mojego konta</Button>
              <Button to="/" variant="secondary">Wróć na ekran główny</Button>
            </>
          }
          note="Rezerwacja jest zapisana tylko w tej przeglądarce. Schronisko nie otrzymało żadnych danych."
        >
          <p>Do zobaczenia w schronisku! Szczegóły rezerwacji znajdziesz też w swoim koncie.</p>
          <InfoBox title="Szczegóły spaceru">
            <WalkRows walk={walk} />
          </InfoBox>
        </MessageCard>
      </div>
    )
  }

  let content
  if (!a) {
    content = (
      <FormCard
        title="Jak umówić spacer?"
        subtitle="Spacer zapoznawczy to ostatni krok przed adopcją. Najpierw schronisko musi zaakceptować Twój wniosek."
      >
        <Steps variant="cards" steps={STEPS} current={0} />
        <div className="actions">
          <Button to="/zwierzeta">Przejdź do katalogu</Button>
        </div>
      </FormCard>
    )
  } else if (a.status === STATUS.pending) {
    content = (
      <FormCard tag="Rezerwacja zablokowana" tagTone="gray" title="Czekamy na decyzję schroniska">
        <Steps variant="cards" steps={STEPS} current={1} />
        <div>
          <DetailRow label="Numer wniosku">{a.number}</DetailRow>
          <DetailRow label="Zwierzę">{a.animalName}</DetailRow>
          <DetailRow label="Status">
            <Tag tone={statusTone[a.status]}>{a.status}</Tag>
          </DetailRow>
        </div>
        <Notice tone="warning">
          Rezerwacja będzie dostępna po akceptacji wniosku.
          {a.notifyCalendar && ' Powiadomimy Cię, gdy kalendarz się otworzy.'}
        </Notice>
        <div className="row">
          <Button to="/powiadomienia" variant="secondary">Zobacz powiadomienia</Button>
          <Button to="/moje-konto" variant="secondary">Przejdź do mojego konta</Button>
        </div>
      </FormCard>
    )
  } else if (a.status === STATUS.rejected) {
    content = (
      <MessageCard title="Wniosek został odrzucony" actions={<Button to="/zwierzeta">Przejdź do katalogu</Button>}>
        <p>
          Spacer można zarezerwować tylko po akceptacji wniosku. Wniosek {a.number} ({a.animalName}) został odrzucony
          przez schronisko. Możesz wybrać zwierzę i złożyć nowy wniosek.
        </p>
      </MessageCard>
    )
  } else if (walk && !editing) {
    const changeDate = () => {
      const open = nextDays().some((d) => d.key === walk.date && !d.note)
      setForm({ date: open ? walk.date : '', time: open ? walk.time : '', people: String(walk.people), rules: true })
      setEditing(true)
    }
    const cancelWalk = () => {
      update({ walk: null })
      notify('walk', '✕', 'Spacer odwołany',
        `Odwołano spacer: ${longDate(walk.date)}, godz. ${walk.time}. Możesz zarezerwować nowy termin.`, '/spacery')
      setCancelling(false)
    }

    content = (
      <FormCard
        tag="Spacer zarezerwowany"
        title="Twój spacer zapoznawczy"
        subtitle="Możesz mieć jedną aktywną rezerwację. Zmień termin lub odwołaj spacer, jeśli plany się zmienią."
        footer={
          <>
            <Button variant="secondary" onClick={() => setCancelling(true)}>Odwołaj spacer</Button>
            <Button onClick={changeDate}>Zmień termin</Button>
          </>
        }
      >
        <AnimalBox image={findAnimal(walk.animalId).image} name={walk.animalName} />
        <WalkRows walk={walk} />
        <Notice>Tryb demonstracyjny: rezerwacja jest zapisana tylko w tej przeglądarce.</Notice>
        {cancelling && (
          <Modal
            title="Odwołać spacer?"
            onClose={() => setCancelling(false)}
            actions={
              <>
                <Button onClick={cancelWalk}>Tak, odwołaj spacer</Button>
                <Button variant="secondary" onClick={() => setCancelling(false)}>Nie, zostaw rezerwację</Button>
              </>
            }
          >
            <p>
              Rezerwacja na {longDate(walk.date)}, godz. {walk.time} zostanie anulowana. Nowy termin możesz wybrać od
              razu po odwołaniu.
            </p>
          </Modal>
        )}
      </FormCard>
    )
  } else {
    const animal = findAnimal(a.animalId)
    const busy = form.date && busySlot(form.date)
    const valid = form.date && form.time && form.people && form.rules

    const submit = () => {
      const title = walk ? 'Termin spaceru zmieniony' : 'Spacer zarezerwowany'
      const people = Number(form.people)
      update({ walk: { animalId: a.animalId, animalName: a.animalName, date: form.date, time: form.time, people } })
      notify('walk', '◷', title,
        `${a.animalName}: ${longDate(form.date)}, godz. ${form.time}, ${people} ${people === 1 ? 'osoba' : 'osoby'}.`,
        '/spacery')
      setForm(emptyForm)
      setEditing(false)
      setConfirmed(title)
    }

    const dayOptions = nextDays().map(({ key, day, note }) => ({
      value: key,
      disabled: Boolean(note),
      label: (
        <>
          <small>{day.toLocaleDateString('pl-PL', { weekday: 'short' }).toUpperCase()}</small>
          {shortDate(day)}
          {note && <small>{note}</small>}
        </>
      ),
    }))

    const slotOptions = SLOTS.map((time) => ({
      value: time,
      disabled: time === busy,
      label: time === busy ? <>{time}<small>zajęte</small></> : time,
    }))

    const summary = [
      ['Zwierzę', animal.name],
      ['Dzień', form.date ? longDate(form.date) : 'Nie wybrano'],
      ['Godzina', form.time || 'Nie wybrano'],
      ['Liczba osób', form.people ? `${form.people} ${form.people === '1' ? 'osoba' : 'osoby'}` : 'Nie wybrano'],
      ['Zasady', form.rules ? 'Zaakceptowane' : 'Do potwierdzenia'],
      ['Miejsce', 'Schronisko Adoptly – adres przykładowy'],
    ]

    content = (
      <div className="walk-layout">
        <FormCard
          tag={`Wniosek ${a.number} zaakceptowany`}
          title={editing ? 'Zmień termin spaceru' : 'Zarezerwuj spacer'}
          subtitle="Tryb demonstracyjny: rezerwacja zapisze się tylko w tej przeglądarce i nie trafi do schroniska."
          footer={
            <>
              {editing ? (
                <Button variant="secondary" onClick={() => setEditing(false)}>Anuluj zmianę</Button>
              ) : (
                <Button to="/moje-konto" variant="secondary">Wróć do konta</Button>
              )}
              {valid ? (
                <Button onClick={submit}>{editing ? 'Zapisz nowy termin' : 'Zarezerwuj spacer'}</Button>
              ) : (
                <p className="next-hint">Uzupełnij pola oznaczone *, aby przejść dalej</p>
              )}
            </>
          }
        >
          <small className="muted">
            <span className="required">*</span> Pola oznaczone * są wymagane
          </small>
          <AnimalBox
            image={animal.image}
            name={animal.name}
            note="Spacer dotyczy zwierzęcia z zaakceptowanego wniosku."
          />
          <ChoiceGroup
            label="Dzień"
            required
            hint="Najbliższe 14 dni. W poniedziałki schronisko jest nieczynne."
            columns={7}
            options={dayOptions}
            value={form.date}
            onChange={(date) => setForm({ ...form, date, time: '' })}
          />
          <ChoiceGroup
            label="Godzina"
            required
            hint={!form.date && 'Najpierw wybierz dzień, aby zobaczyć wolne godziny.'}
            columns={5}
            options={form.date ? slotOptions : []}
            value={form.time}
            onChange={(time) => setForm({ ...form, time })}
          />
          <div className="walk-people">
            <FormField
              label="Liczba osób"
              required
              options={PEOPLE}
              value={form.people}
              onChange={(e) => setForm({ ...form, people: e.target.value })}
              hint="Łącznie z Tobą, najwyżej 4 osoby."
            />
          </div>
          <InfoBox title="Zasady spaceru">
            <ul>
              <li>Spacer trwa około 60 minut.</li>
              <li>
                {animal.species === 'kot'
                  ? 'Spotkanie z kotem odbywa się w pokoju zapoznawczym schroniska.'
                  : 'Pies przez cały czas pozostaje na smyczy zapewnionej przez schronisko.'}
              </li>
              <li>Zabierz ze sobą dokument tożsamości.</li>
              <li>Dzieci uczestniczą wyłącznie pod opieką osoby dorosłej.</li>
            </ul>
          </InfoBox>
          <Checkbox
            label={
              <strong className="walk-rules">
                Zapoznałem(-am) się z zasadami spaceru <span className="required">*</span>
              </strong>
            }
            checked={form.rules}
            onChange={(e) => setForm({ ...form, rules: e.target.checked })}
          />
        </FormCard>

        <Card className="walk-summary">
          <h3>Podsumowanie</h3>
          {summary.map(([label, value]) => (
            <DetailRow key={label} label={label}>{value}</DetailRow>
          ))}
          <p className="muted">Nic nie jest wysyłane do schroniska.</p>
        </Card>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Spacer zapoznawczy"
        description="Poznaj zwierzę osobiście przed adopcją. Rezerwacja jest możliwa po akceptacji wniosku."
        crumbs={[{ label: 'Spacery' }]}
      />
      {content}
    </>
  )
}

function WalkRows({ walk }) {
  return (
    <div>
      {walkRows(walk).map(([label, value]) => (
        <DetailRow key={label} label={label}>{value}</DetailRow>
      ))}
    </div>
  )
}
