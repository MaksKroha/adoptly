import { Button, Card, DetailRow, InfoBox, MessageCard, PageHeader, Steps, Tag, TestPanel } from '../../components'
import { shortDate, walkRows } from '../../data.js'
import { STATUS, statusTone, useStore } from '../../store.jsx'

// What the moderator's decision does: [notification icon, title, text, link]
const decisions = {
  [STATUS.accepted]: ['✓', 'Wniosek zaakceptowany', (a) =>
    `Schronisko zaakceptowało wniosek ${a.number} (${a.animalName}). Zarezerwuj teraz spacer zapoznawczy.`, '/spacery'],
  [STATUS.rejected]: ['✕', 'Wniosek odrzucony', (a) =>
    `Schronisko odrzuciło wniosek ${a.number} (${a.animalName}). Możesz złożyć nowy wniosek.`, '/moje-konto'],
  [STATUS.pending]: ['✎', 'Wniosek ponownie rozpatrywany', (a) =>
    `Wniosek ${a.number} wrócił do etapu rozpatrywania.`, '/moje-konto'],
}

export default function Account() {
  const { application: a, walk, notifications, update, notify } = useStore()
  const unread = notifications.filter((n) => !n.read).length
  const notificationsButton = (
    <Button to="/powiadomienia" variant="secondary">Powiadomienia ({unread})</Button>
  )

  const header = (
    <PageHeader title="Moje konto" description="Demonstracyjny panel do sprawdzania wniosku i kolejnych etapów." />
  )

  if (!a) {
    return (
      <>
        {header}
        <div className="narrow stack">
          <MessageCard title="Nie masz aktywnego wniosku" actions={<Button to="/zwierzeta">Przejdź do katalogu</Button>}>
            <p>Możesz go złożyć po wybraniu dostępnego zwierzęcia z katalogu.</p>
          </MessageCard>
          <div className="actions">{notificationsButton}</div>
        </div>
      </>
    )
  }

  const accepted = a.status === STATUS.accepted
  const rejected = a.status === STATUS.rejected

  const decide = (status) => {
    // A walk is only allowed with an accepted application, so any other decision cancels it
    if (status !== STATUS.accepted && walk) {
      update({ walk: null })
      notify('walk', '✕', 'Spacer odwołany',
        `Rezerwacja spaceru została anulowana, ponieważ zmienił się status wniosku ${a.number}.`, '/spacery')
    }
    update({ application: { ...a, status } })
    const [icon, title, text, link] = decisions[status]
    notify('application', icon, title, text(a), link)
  }

  const timeline = [
    { label: 'Wniosek wysłany', note: shortDate(a.submittedAt) },
    { label: 'Rozpatrywanie', note: accepted || rejected ? 'Zakończone' : 'Trwa' },
    { label: 'Decyzja', note: accepted ? 'Zaakceptowany' : rejected ? 'Odrzucony' : 'Oczekuje' },
    {
      label: 'Spacer zapoznawczy',
      note: walk ? `${shortDate(walk.date)}, ${walk.time}` : accepted ? 'Do zarezerwowania' : rejected ? 'Niedostępny' : 'Po akceptacji',
    },
    { label: 'Adopcja', note: rejected ? 'Niedostępna' : 'Po spacerze' },
  ]

  let next = 'Wniosek czeka na decyzję schroniska. O każdej zmianie statusu poinformujemy Cię w powiadomieniach. Kalendarz spacerów otworzy się po akceptacji.'
  let calendar = <Button to="/spacery" variant="secondary">Kalendarz spacerów (dostępny po akceptacji)</Button>
  if (rejected) {
    next = 'Schronisko odrzuciło ten wniosek. Możesz wybrać zwierzę z katalogu i złożyć nowy wniosek.'
    calendar = <Button to="/spacery" variant="secondary">Kalendarz spacerów (niedostępny)</Button>
  } else if (accepted && walk) {
    next = 'Spacer zapoznawczy jest zarezerwowany. Po spacerze schronisko omówi z Tobą dalsze kroki adopcji – ten etap nie jest częścią prototypu.'
    calendar = <Button to="/spacery" variant="secondary">Kalendarz spacerów</Button>
  } else if (accepted) {
    next = 'Schronisko zaakceptowało wniosek. Następny krok to spacer zapoznawczy – wybierz termin w kalendarzu spacerów.'
    calendar = <Button to="/spacery">Kalendarz spacerów – zarezerwuj spacer</Button>
  }

  return (
    <>
      {header}
      <div className="narrow stack">
        <Card className="stack">
          <Tag tone={rejected ? 'alert' : 'mint'}>{rejected ? 'Wniosek zakończony' : 'Aktywny wniosek'}</Tag>
          <h2 className="section-title">Wniosek {a.number}</h2>
          <Steps
            variant="timeline"
            steps={timeline}
            current={a.status === STATUS.pending ? 1 : rejected ? 2 : 3}
            rejected={rejected}
          />
          <div>
            <DetailRow label="Podopieczny">{a.animalName}</DetailRow>
            <DetailRow label="Wnioskodawca">{a.name}</DetailRow>
            <DetailRow label="Status">
              <Tag tone={statusTone[a.status]}>{a.status}</Tag>
            </DetailRow>
          </div>
          <InfoBox title="Co dalej?" tone={rejected ? 'peach' : 'mint'}>
            <p>{next}</p>
          </InfoBox>
          <div className="row">
            {rejected && <Button to="/zwierzeta">Złóż nowy wniosek</Button>}
            {notificationsButton}
            {calendar}
          </div>
        </Card>

        {walk && (
          <Card className="stack">
            <Tag tone="peach">Spacer zapoznawczy</Tag>
            <h2 className="section-title">Twoja rezerwacja</h2>
            <div>
              {walkRows(walk).map(([label, value]) => (
                <DetailRow key={label} label={label}>{value}</DetailRow>
              ))}
            </div>
            <div className="row">
              <Button to="/spacery" variant="secondary">Zmień termin lub odwołaj</Button>
            </div>
          </Card>
        )}

        <TestPanel
          title="Symulacja decyzji schroniska"
          actions={
            <>
              <Button small disabled={accepted} onClick={() => decide(STATUS.accepted)}>Zaakceptuj wniosek</Button>
              <Button small variant="secondary" disabled={rejected} onClick={() => decide(STATUS.rejected)}>
                Odrzuć wniosek
              </Button>
              <Button small variant="secondary" disabled={!accepted && !rejected} onClick={() => decide(STATUS.pending)}>
                Przywróć: w trakcie rozpatrywania
              </Button>
            </>
          }
        >
          <p>
            Panel dla moderatora testu. Zastępuje brakujący panel pracownika schroniska i nie jest częścią serwisu dla
            użytkownika. Obecny status: <strong>{a.status}</strong>.
          </p>
        </TestPanel>
      </div>
    </>
  )
}
