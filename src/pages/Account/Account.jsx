import { useState } from 'react'
import {
  Button,
  Card,
  DetailRow,
  InfoBox,
  MessageCard,
  Modal,
  Notice,
  PageHeader,
  Steps,
  Tag,
} from '../../components'
import { longDate, shortDate, walkRows } from '../../data.js'
import { isActiveStatus, STATUS, statusTone, useStore } from '../../store.jsx'

export default function Account() {
  const {
    application,
    applications = [],
    surveyDrafts = {},
    clearSurveyDraft,
    walk,
    notifications,
    update,
    notify,
  } = useStore()
  const [confirmWithdraw, setConfirmWithdraw] = useState(false)

  const unread = notifications.filter((n) => !n.read).length
  const notificationsButton = (
    <Button to="/powiadomienia" variant="secondary">
      Powiadomienia ({unread})
    </Button>
  )

  const header = (
    <PageHeader
      title="Moje konto"
      description="Śledź status swojego wniosku, rozpoczęte ankiety, rezerwację spaceru oraz historię zgłoszeń."
    />
  )

  const sortedApps = [...(applications.length ? applications : application ? [application] : [])].sort((x, y) => {
    const xActive = isActiveStatus(x.status) ? 1 : 0
    const yActive = isActiveStatus(y.status) ? 1 : 0
    if (xActive !== yActive) return yActive - xActive
    return new Date(y.submittedAt) - new Date(x.submittedAt)
  })

  const activeApp = sortedApps.find((app) => isActiveStatus(app.status)) || null
  const archivedApps = sortedApps.filter((app) => !isActiveStatus(app.status))
  const draftList = Object.values(surveyDrafts)

  const withdrawApplication = () => {
    if (!activeApp) return
    const updatedApp = {
      ...activeApp,
      status: STATUS.withdrawn,
      reason: 'Wniosek wycofany przez użytkownika.',
      closedAt: new Date().toISOString(),
    }
    const nextList = sortedApps.map((item) => (item.number === activeApp.number ? updatedApp : item))

    update({
      application: updatedApp,
      applications: nextList,
      walk: null,
    })

    if (walk) {
      notify(
        'walk',
        '✕',
        'Spacer odwołany',
        `Rezerwacja spaceru dla ${activeApp.animalName} została anulowana po wycofaniu wniosku ${activeApp.number}.`,
        '/spacery'
      )
    }

    notify(
      'application',
      '✕',
      'Wniosek wycofany',
      `Wniosek ${activeApp.number} dotyczący zwierzęcia ${activeApp.animalName} został wycofany i przeniesiony do archiwum.`,
      '/moje-konto'
    )
    setConfirmWithdraw(false)
  }

  const finalizeWalk = () => {
    if (!activeApp) return
    const adopted = Math.random() < 0.65
    const finalStatus = adopted ? STATUS.adopted : STATUS.rejected
    const reason = adopted
      ? ''
      : 'Po spacerze zapoznawczym schronisko uznało, że zwierzak potrzebuje bardziej doświadczonego opiekuna.'

    const updatedApp = {
      ...activeApp,
      status: finalStatus,
      reason,
      closedAt: new Date().toISOString(),
    }

    const nextList = sortedApps.map((item) => (item.number === activeApp.number ? updatedApp : item))
    update({ application: updatedApp, applications: nextList, walk: null })

    notify(
      'application',
      adopted ? '✓' : '✕',
      adopted ? 'Adopcja zaakceptowana!' : 'Adopcja odrzucona po spacerze',
      adopted
        ? `Gratulacje! Po spacerze zapoznawczym ${activeApp.animalName} może do Ciebie trafić.`
        : `Niestety po spacerze wniosek ${activeApp.number} (${activeApp.animalName}) został odrzucony. Powód: ${reason}`,
      '/moje-konto'
    )
  }

  return (
    <>
      {header}
      <div className="narrow stack">
        {activeApp ? (
          <Card className="stack">
            <div className="row-between">
              <Tag tone={statusTone[activeApp.status]}>{activeApp.status}</Tag>
              <small className="muted">Złożono: {shortDate(activeApp.submittedAt)}</small>
            </div>
            <h2 className="section-title">Aktywny wniosek {activeApp.number}</h2>

            <Steps
              variant="timeline"
              steps={[
                { label: 'Wniosek wysłany', note: shortDate(activeApp.submittedAt) },
                {
                  label: 'Rozpatrywanie',
                  note: activeApp.status === STATUS.accepted ? 'Zakończone' : 'Trwa',
                },
                {
                  label: 'Decyzja',
                  note: activeApp.status === STATUS.accepted ? 'Zaakceptowany' : 'Oczekuje',
                },
                {
                  label: 'Spacer zapoznawczy',
                  note: walk
                    ? `${shortDate(walk.date)}, ${walk.time}`
                    : activeApp.status === STATUS.accepted
                      ? 'Do zarezerwowania'
                      : 'Po akceptacji',
                },
                { label: 'Decyzja po spacerze', note: 'Adopcja' },
              ]}
              current={activeApp.status === STATUS.pending ? 1 : walk ? 3 : 2}
            />

            <div>
              <DetailRow label="Podopieczny">{activeApp.animalName}</DetailRow>
              <DetailRow label="Wnioskodawca">{activeApp.name}</DetailRow>
              <DetailRow label="Status">
                <Tag tone={statusTone[activeApp.status]}>{activeApp.status}</Tag>
              </DetailRow>
            </div>

            <InfoBox title="Co dalej?" tone={activeApp.status === STATUS.accepted ? 'mint' : 'peach'}>
              {activeApp.status === STATUS.pending && (
                <p>
                  Wniosek czeka na decyzję schroniska. O każdej zmianie statusu poinformujemy Cię w powiadomieniach.
                  Kalendarz spacerów otworzy się po akceptacji.
                </p>
              )}
              {activeApp.status === STATUS.accepted && !walk && (
                <p>
                  Wniosek został zaakceptowany! Następny krok to spacer zapoznawczy – wybierz dogodny termin w
                  kalendarzu spacerów.
                </p>
              )}
              {activeApp.status === STATUS.accepted && walk && (
                <p>
                  Spacer zapoznawczy jest zarezerwowany. Po spotkaniu kliknij „Zakończ spacer i poznaj decyzję”, aby
                  sprawdzić ostateczny wynik adopcji.
                </p>
              )}
            </InfoBox>

            <div className="row">
              {activeApp.status === STATUS.accepted ? (
                <Button to="/spacery">{walk ? 'Zarządzaj spacerem' : 'Zarezerwuj spacer'}</Button>
              ) : (
                <Button to="/spacery" variant="secondary">Kalendarz spacerów</Button>
              )}
              {notificationsButton}
              <Button variant="secondary" onClick={() => setConfirmWithdraw(true)}>
                Wycofaj wniosek
              </Button>
            </div>
          </Card>
        ) : (
          <MessageCard
            title="Nie masz aktywnego wniosku"
            actions={
              <>
                <Button to="/zwierzeta">Przejdź do katalogu</Button>
                {notificationsButton}
              </>
            }
          >
            <p>Wybierz dostępnego podopiecznego z katalogu, aby złożyć nowy wniosek adopcyjny.</p>
          </MessageCard>
        )}

        {draftList.length > 0 && (
          <section className="stack">
            <div className="row-between">
              <h2 className="section-title">Rozpoczęte ankiety</h2>
              <span className="muted">Zapisane szkice: {draftList.length}</span>
            </div>
            {draftList.map((draft) => (
              <Card key={draft.animalId} className="stack">
                <div className="row-between">
                  <div>
                    <strong>{draft.animalName}</strong>
                    <p className="muted">Zapisano na etapie {draft.step + 1} z 4</p>
                  </div>
                  <Tag tone="peach">Wersja robocza</Tag>
                </div>
                <div className="row">
                  <Button to={`/ankieta/${draft.animalId}`}>Kontynuuj ankietę</Button>
                  <Button variant="secondary" onClick={() => clearSurveyDraft(draft.animalId)}>
                    Usuń szkic
                  </Button>
                </div>
              </Card>
            ))}
          </section>
        )}

        {walk && activeApp && (
          <Card className="stack">
            <Tag tone="peach">Spacer zapoznawczy</Tag>
            <h2 className="section-title">Twoja rezerwacja</h2>
            <div>
              {walkRows(walk).map(([label, value]) => (
                <DetailRow key={label} label={label}>{value}</DetailRow>
              ))}
            </div>
            <div className="row">
              <Button onClick={finalizeWalk}>Zakończ spacer i poznaj decyzję</Button>
              <Button to="/spacery" variant="secondary">Zmień termin lub odwołaj</Button>
            </div>
          </Card>
        )}

        {archivedApps.length > 0 && (
          <section className="stack">
            <div className="row-between">
              <h2 className="section-title">Archiwum wniosków</h2>
              <span className="muted">Łącznie: {archivedApps.length}</span>
            </div>

            {archivedApps.map((item) => (
              <Card key={item.number} className="stack">
                <div className="row-between">
                  <div>
                    <strong>{item.number} · {item.animalName}</strong>
                    <p className="muted">Złożono: {longDate(item.submittedAt)}</p>
                  </div>
                  <Tag tone={statusTone[item.status] || 'alert'}>{item.status}</Tag>
                </div>

                {(item.status === STATUS.rejected || item.status === STATUS.withdrawn) && item.reason && (
                  <Notice tone="error">
                    <strong>Powód:</strong> {item.reason}
                  </Notice>
                )}

                {item.status === STATUS.adopted && (
                  <InfoBox tone="mint" title="Adopcja zakończona sukcesem">
                    <p>{item.animalName} znalazł nowy dom. Dziękujemy za adopcję!</p>
                  </InfoBox>
                )}
              </Card>
            ))}
          </section>
        )}
      </div>

      {confirmWithdraw && (
        <Modal
          title="Wycofać wniosek?"
          onClose={() => setConfirmWithdraw(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setConfirmWithdraw(false)}>
                Anuluj
              </Button>
              <Button onClick={withdrawApplication}>Tak, wycofaj wniosek</Button>
            </>
          }
        >
          <p>
            Czy na pewno chcesz wycofać wniosek <strong>{activeApp?.number}</strong> dotyczący zwierzęcia{' '}
            <strong>{activeApp?.animalName}</strong>? Wniosek trafi do archiwum, a ewentualny spacer zostanie odwołany.
          </p>
        </Modal>
      )}
    </>
  )
}