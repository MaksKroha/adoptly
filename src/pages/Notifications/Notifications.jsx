import { Link } from 'react-router-dom'
import { Button, Card, Checkbox, NotificationItem, PageHeader } from '../../components'
import { dateTime } from '../../data.js'
import { useStore } from '../../store.jsx'
import './Notifications.css'

const categories = {
  application: ['Status wniosku', 'mint'],
  walk: ['Spacery', 'peach'],
  payment: ['Wpłaty', 'gray'],
}

const events = [
  ['application', 'Status wniosku', 'Wysłanie wniosku i decyzja schroniska.'],
  ['walk', 'Spacery', 'Rezerwacja, zmiana i odwołanie spaceru. Domyślnie zgodnie z odpowiedzią z ankiety.'],
  ['payment', 'Wpłaty', 'Demonstracyjne wpłaty na zbiórki.'],
]

export default function Notifications() {
  const { notifications, settings, update } = useStore()
  const unread = notifications.filter((n) => !n.read).length

  const markRead = (id) =>
    update((s) => ({ notifications: s.notifications.map((n) => (id && n.id !== id ? n : { ...n, read: true })) }))

  const toggle = (key) => (e) => update((s) => ({ settings: { ...s.settings, [key]: e.target.checked } }))

  return (
    <>
      <PageHeader
        title="Powiadomienia"
        description="Zmiany statusu wniosku, spacery i wpłaty w jednym miejscu."
        crumbs={[{ label: 'Moje konto', to: '/moje-konto' }, { label: 'Powiadomienia' }]}
      />
      <div className="narrow stack">
        <Card className="stack notifications">
          <div className="row-between">
            <div>
              <h2 className="section-title">Wszystkie powiadomienia</h2>
              <small className="muted">Nieprzeczytane: {unread}</small>
            </div>
            {unread > 0 && (
              <Button small variant="secondary" onClick={() => markRead()}>
                Oznacz wszystkie jako przeczytane
              </Button>
            )}
          </div>

          {notifications.length > 0 ? (
            notifications.map((n) => (
              <Link key={n.id} to={n.link} className="notification-link" onClick={() => markRead(n.id)}>
                <NotificationItem
                  icon={n.icon}
                  category={categories[n.type][0]}
                  categoryTone={categories[n.type][1]}
                  date={dateTime(n.date) + (n.email ? ' · kopia e-mail (demonstracja)' : '')}
                  title={n.title}
                  unread={!n.read}
                >
                  {n.body}
                </NotificationItem>
              </Link>
            ))
          ) : (
            <div className="notifications-empty">
              <h2>Brak powiadomień</h2>
              <p className="muted">
                Pojawią się tutaj po wysłaniu wniosku, decyzji schroniska, rezerwacji spaceru lub demonstracyjnej
                wpłacie.
              </p>
              <Button to="/zwierzeta" variant="secondary">Przejdź do katalogu</Button>
            </div>
          )}
        </Card>

        <Card className="stack">
          <h2 className="notifications-settings-title">Ustawienia powiadomień</h2>
          <p className="muted">Tryb demonstracyjny: żadne wiadomości nie wychodzą poza tę przeglądarkę.</p>
          <div className="grid-2">
            <fieldset className="fieldset">
              <legend className="label">Kanały</legend>
              <Checkbox label="W aplikacji" hint="Zawsze włączone." checked disabled />
              <Checkbox
                label="E-mail (demonstracja – nic nie jest wysyłane)"
                checked={settings.email}
                onChange={toggle('email')}
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="label">Zdarzenia</legend>
              {events.map(([key, label, hint]) => (
                <Checkbox key={key} label={label} hint={hint} checked={settings[key]} onChange={toggle(key)} />
              ))}
            </fieldset>
          </div>
          <small className="muted">
            Wyłączenie typu zdarzeń zatrzymuje nowe powiadomienia tego typu. Wcześniejsze zostają na liście.
          </small>
        </Card>

        <div className="row">
          <Button to="/moje-konto" variant="secondary">Wróć do mojego konta</Button>
        </div>
      </div>
    </>
  )
}
