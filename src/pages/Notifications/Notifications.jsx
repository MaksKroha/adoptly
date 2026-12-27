import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Checkbox, NotificationItem, PageHeader, RadioChip } from '../../components'
import { dateTime } from '../../data.js'
import { useStore } from '../../store.jsx'
import './Notifications.css'

const filters = [
  ['all', 'Wszystkie'],
  ['application', 'Tylko wnioski'],
  ['walk', 'Spacery'],
  ['payment', 'Wpłaty'],
]

const events = [
  ['application', 'Status wniosku', 'Wysłanie wniosku, akceptacja, odrzucenie i wycofanie.'],
  ['walk', 'Spacery', 'Rezerwacja, zmiana i odwołanie spaceru.'],
  ['payment', 'Wpłaty', 'Potwierdzenia wpłat na zbiórki.'],
]

function getNotificationStyle(n) {
  const text = `${n.title || ''} ${n.body || ''}`.toLowerCase()

  if (n.type === 'application') {
    if (text.includes('odrzucon') || text.includes('wycofan')) {
      return { variant: 'error', label: 'Wniosek odrzucony', tone: 'alert' }
    }
    if (text.includes('adoptowan') || text.includes('adopcja zaakceptowana')) {
      return { variant: 'success', label: 'Decyzja finalna · Adopcja', tone: 'mint' }
    }
    if (text.includes('zaakceptowan')) {
      return { variant: 'success', label: 'Wniosek zaakceptowany', tone: 'mint' }
    }
    return { variant: 'pending', label: 'Wniosek oczekuje', tone: 'peach' }
  }

  if (n.type === 'walk') {
    if (text.includes('odwołan') || text.includes('anulowan')) {
      return { variant: 'error', label: 'Spacer odwołany', tone: 'alert' }
    }
    return { variant: 'walk', label: 'Spacer', tone: 'peach' }
  }

  if (n.type === 'payment') {
    return { variant: 'payment', label: 'Zbiórka · Wpłata', tone: 'gray' }
  }

  return { variant: 'default', label: 'Informacja', tone: 'gray' }
}

export default function Notifications() {
  const { notifications, settings, update } = useStore()
  const [filter, setFilter] = useState('all')

  const unread = notifications.filter((n) => !n.read).length
  const visible =
    filter === 'all' ? notifications : notifications.filter((n) => n.type === filter)

  const markRead = (id) =>
    update((s) => ({
      notifications: s.notifications.map((n) => (id && n.id !== id ? n : { ...n, read: true })),
    }))

  const toggle = (key) => (e) =>
    update((s) => ({ settings: { ...s.settings, [key]: e.target.checked } }))

  return (
    <>
      <PageHeader
        title="Powiadomienia"
        description="Najważniejsze informacje o Twoich wnioskach, spacerach i wpłatach."
        crumbs={[{ label: 'Moje konto', to: '/moje-konto' }, { label: 'Powiadomienia' }]}
      />
      <div className="narrow stack">
        <Card className="stack notifications">
          <div className="row-between">
            <div>
              <h2 className="section-title">Lista powiadomień</h2>
              <small className="muted">Nieprzeczytane: {unread}</small>
            </div>
            {unread > 0 && (
              <Button small variant="secondary" onClick={() => markRead()}>
                Oznacz wszystkie jako przeczytane
              </Button>
            )}
          </div>

          <div className="row notifications-filters">
            {filters.map(([value, label]) => (
              <RadioChip
                key={value}
                name="notif-filter"
                label={label}
                checked={filter === value}
                onChange={() => setFilter(value)}
              />
            ))}
          </div>

          {visible.length > 0 ? (
            visible.map((n) => {
              const style = getNotificationStyle(n)
              return (
                <Link
                  key={n.id}
                  to={n.link}
                  className="notification-link"
                  onClick={() => markRead(n.id)}
                >
                  <NotificationItem
                    icon={n.icon}
                    category={style.label}
                    categoryTone={style.tone}
                    variant={style.variant}
                    date={dateTime(n.date)}
                    title={n.title}
                    unread={!n.read}
                  >
                    {n.body}
                  </NotificationItem>
                </Link>
              )
            })
          ) : (
            <div className="notifications-empty">
              <h2>Brak powiadomień</h2>
              <p className="muted">W tej kategorii nie ma jeszcze żadnych wiadomości.</p>
              <Button to="/zwierzeta" variant="secondary">Przejdź do katalogu</Button>
            </div>
          )}
        </Card>

        <Card className="stack">
          <h2 className="notifications-settings-title">Ustawienia powiadomień</h2>
          <div className="grid-2">
            <fieldset className="fieldset">
              <legend className="label">Kanały</legend>
              <Checkbox label="W aplikacji" hint="Zawsze włączone." checked disabled />
              <Checkbox
                label="Powiadomienia e-mail"
                checked={settings.email}
                onChange={toggle('email')}
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="label">Zdarzenia</legend>
              {events.map(([key, label, hint]) => (
                <Checkbox
                  key={key}
                  label={label}
                  hint={hint}
                  checked={settings[key]}
                  onChange={toggle(key)}
                />
              ))}
            </fieldset>
          </div>
        </Card>

        <div className="row">
          <Button to="/moje-konto" variant="secondary">Wróć do mojego konta</Button>
        </div>
      </div>
    </>
  )
}