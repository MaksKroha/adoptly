import { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Button, Checkbox, DetailRow, FormCard, FormField, InfoBox, MessageCard, Notice, PageHeader, Steps,
} from '../../components'
import { findAnimal } from '../../data.js'
import { STATUS, useStore } from '../../store.jsx'
import NotFound from '../NotFound'

const STEPS = ['O Tobie', 'Warunki', 'Załączniki', 'Podsumowanie']

const options = (...pairs) => [{ value: '', label: 'Wybierz' }, ...pairs.map(([value, label]) => ({ value, label }))]
const yesNo = options(['tak', 'Tak'], ['nie', 'Nie'])

const emptyForm = {
  name: '', email: '', housing: '', hoursAway: '', children: '', childrenAge: '',
  otherPets: '', otherPetsDetails: '', experience: '', photo: '', notifyCalendar: true,
}

function validate(step, f) {
  const errors = {}
  if (step === 0) {
    if (f.name.trim().length < 3) errors.name = 'Wpisz imię i nazwisko.'
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) errors.email = 'Wpisz poprawny adres e-mail.'
  }
  if (step === 1) {
    for (const key of ['housing', 'hoursAway', 'children', 'otherPets', 'experience']) {
      if (!f[key]) errors[key] = 'Wybierz odpowiedź.'
    }
    if (f.children === 'tak' && !f.childrenAge) errors.childrenAge = 'Wybierz grupę wiekową.'
    if (f.otherPets === 'tak' && !f.otherPetsDetails.trim()) errors.otherPetsDetails = 'Opisz pozostałe zwierzęta.'
  }
  if (step === 2 && !f.photo) errors.photo = 'Dodaj zdjęcie lub skorzystaj z materiału przykładowego.'
  return errors
}

export default function Survey() {
  const { id } = useParams()
  const { application, lastSurvey, update, notify } = useStore()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const animal = findAnimal(id)
  if (!animal) return <NotFound />

  if (sent) {
    return (
      <div className="narrow">
        <MessageCard
          icon="✓"
          title="Wniosek został zapisany"
          actions={<Button to="/moje-konto">Zobacz status wniosku</Button>}
          note="Nie wysłano żadnych danych do schroniska. Jest to zapis lokalny w przeglądarce."
        >
          <p>
            Wysłanie w prototypie zakończyło się powodzeniem. Możesz sprawdzić jego numer i demonstracyjny status w
            swoim koncie.
          </p>
          <InfoBox title="Potwierdzenie">
            <div>
              <DetailRow label="Numer wniosku">{application.number}</DetailRow>
              <DetailRow label="Zwierzę">{application.animalName}</DetailRow>
              <DetailRow label="Status">{application.status}</DetailRow>
            </div>
          </InfoBox>
          <InfoBox title="Na przyszłość">
            <p>
              Twoje odpowiedzi zostały lokalnie zapamiętane. Gdybyś kiedyś musiał wypełnić ankietę ponownie, możesz
              przywrócić je jednym kliknięciem na pierwszym etapie formularza.
            </p>
          </InfoBox>
        </MessageCard>
      </div>
    )
  }

  if (!animal.available || (application && application.status !== STATUS.rejected)) {
    return (
      <div className="narrow">
        {animal.adopted ? (
          <MessageCard title="Zwierzę zostało już adoptowane" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
            <p>{animal.name} znalazł już nowy dom i ankieta nie jest już aktywna.</p>
          </MessageCard>
        ) : animal.available ? (
          <MessageCard title="Masz już aktywny wniosek" actions={<Button to="/moje-konto">Przejdź do mojego konta</Button>}>
            <p>
              W obecnym procesie można mieć jeden aktywny wniosek adopcyjny. Sprawdź jego status w swoim panelu.
            </p>
          </MessageCard>
        ) : (
          <MessageCard title="Wniosek niedostępny" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
            <p>{animal.name} czeka na badania.</p>
          </MessageCard>
        )}
      </div>
    )
  }

  const set = (key, value) => {
    setForm({ ...form, [key]: value })
    setErrors({ ...errors, [key]: undefined })
  }

  const restoreLastSurvey = () => {
    if (!lastSurvey) return
    setForm({ ...emptyForm, ...lastSurvey })
    setErrors({})
  }

  // A required field bound to the form
  const field = (key, label, props) => (
    <FormField
      label={label}
      required
      value={form[key]}
      onChange={(e) => set(key, e.target.value)}
      error={errors[key]}
      {...props}
    />
  )

  const next = () => {
    const found = validate(step, form)
    setErrors(found)
    if (Object.keys(found).length === 0) setStep(step + 1)
  }

  const submit = () => {
    // A new application can only replace a rejected one, so the number goes up by one
    const count = application ? Number(application.number.slice(-3)) : 0
    const number = `ADP-DEMO-${String(count + 1).padStart(3, '0')}`
    update((s) => ({
      application: {
        number, animalId: animal.id, animalName: animal.name, name: form.name, email: form.email,
        notifyCalendar: form.notifyCalendar, submittedAt: new Date().toISOString(), status: STATUS.pending,
      },
      lastSurvey: form,
      walk: null,
      settings: { ...s.settings, walk: form.notifyCalendar },
    }))
    notify(
      'application', '✎', 'Wniosek wysłany',
      `Wniosek ${number} dotyczący zwierzęcia ${animal.name} czeka na decyzję schroniska.`, '/moje-konto'
    )
    setSent(true)
  }

  const summary = [
    ['Zwierzę', animal.name],
    ['Wnioskodawca', form.name],
    ['E-mail', form.email],
    ['Warunki', form.housing],
    ['Dzieci', form.children === 'tak' ? `Tak, ${form.childrenAge}` : 'Nie'],
    ['Inne zwierzęta', form.otherPets === 'tak' ? form.otherPetsDetails : 'Nie'],
    ['Czas poza domem', form.hoursAway],
    ['Poprzednia opieka nad zwierzęciem', form.experience === 'tak' ? 'Tak' : 'Nie'],
    ['Zdjęcie', form.photo],
    ['Kalendarz po akceptacji', form.notifyCalendar ? 'Powiadomić' : 'Bez powiadomienia'],
  ]

  return (
    <>
      <PageHeader
        title="Ankieta przedadopcyjna"
        description={`Wniosek dotyczący zwierzęcia: ${animal.name}`}
        crumbs={[
          { label: 'Zwierzęta', to: '/zwierzeta' },
          { label: animal.name, to: `/zwierzeta/${id}` },
          { label: 'Ankieta' },
        ]}
      />
      <div className="narrow stack">
        <Steps steps={STEPS} current={step} />
        <FormCard
          title={STEPS[step]}
          subtitle={
            <>
              Etap {step + 1} z 4 · {animal.name}
              {step < 3 && (
                <>
                  {' '}· Pola oznaczone <span className="required">*</span> są wymagane
                </>
              )}
            </>
          }
          footer={
            <>
              {step === 0 ? (
                <Button to={`/zwierzeta/${id}`} variant="secondary">Anuluj</Button>
              ) : (
                <Button variant="secondary" onClick={() => setStep(step - 1)}>Wróć</Button>
              )}
              {step === 3 ? <Button onClick={submit}>Wyślij wniosek</Button> : <Button onClick={next}>Dalej</Button>}
            </>
          }
        >
          {step === 0 && (
            <>
              {lastSurvey && (
                <InfoBox title="Masz zapisane dane z poprzedniej ankiety">
                  <div className="row-between">
                    <p>Możesz przywrócić swoje wcześniejsze odpowiedzi, żeby nie wpisywać wszystkiego od nowa.</p>
                    <Button small variant="secondary" onClick={restoreLastSurvey}>
                      Przywróć dane
                    </Button>
                  </div>
                </InfoBox>
              )}
              <div className="grid-2">
                {field('name', 'Imię i nazwisko', { autoComplete: 'name', placeholder: 'Np. Marta Nowak' })}
                {field('email', 'Adres e-mail', {
                  type: 'email', autoComplete: 'email', placeholder: 'Np. marta@example.com',
                })}
              </div>
              <InfoBox title="Po co te informacje?">
                <p>Dane służą wyłącznie do demonstracyjnego wniosku. Nie są przesyłane do schroniska ani serwera.</p>
              </InfoBox>
            </>
          )}

          {step === 1 && (
            <>
              <div className="grid-2">
                {field('housing', 'Rodzaj mieszkania', { options: options(['mieszkanie', 'Mieszkanie'], ['dom', 'Dom']) })}
                {field('hoursAway', 'Ile godzin dziennie dom bywa pusty?', {
                  options: options(['0-2', 'Do 2 godzin'], ['3-6', 'Od 3 do 6 godzin'], ['7+', '7 godzin i więcej']),
                })}
                {field('children', 'Czy w domu mieszkają dzieci?', { options: yesNo })}
                {field('otherPets', 'Czy są inne zwierzęta?', { options: yesNo })}
                {form.children === 'tak' &&
                  field('childrenAge', 'Wiek dzieci', {
                    options: options(['0-5', 'Do 5 lat'], ['6-12', 'Od 6 do 12 lat'], ['13+', '13 lat i więcej']),
                  })}
                {form.otherPets === 'tak' &&
                  field('otherPetsDetails', 'Jakie zwierzęta?', { placeholder: 'Np. kot, 4 lata' })}
              </div>
              {field('experience', 'Czy opiekowano się już zwierzęciem?', { options: yesNo })}
            </>
          )}

          {step === 2 && (
            <>
              <InfoBox title="Zdjęcie warunków domowych">
                <p>
                  Dodaj przykładowe zdjęcie albo użyj gotowego pliku demonstracyjnego. Nie wysyłamy zdjęć do żadnego
                  serwera.
                </p>
              </InfoBox>
              <FormField
                label="Dodaj zdjęcie"
                required
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => e.target.files[0] && set('photo', e.target.files[0].name)}
                hint="Format JPG, PNG lub WEBP, maksymalnie 5 MB. Podczas testów można skorzystać z przycisku poniżej."
                error={errors.photo}
              />
              <Button variant="secondary" onClick={() => set('photo', 'Zdjęcie przykładowe, demonstracja')}>
                Użyj przykładowego zdjęcia w teście
              </Button>
              {form.photo && (
                <InfoBox>
                  <div className="row-between">
                    <p>
                      <strong>Dodane materiały:</strong> {form.photo}
                    </p>
                    <Button small variant="secondary" onClick={() => set('photo', '')}>Usuń</Button>
                  </div>
                </InfoBox>
              )}
              <Checkbox
                label="Chcę otrzymać informację o możliwości rezerwacji spaceru po pozytywnej akceptacji ankiety."
                checked={form.notifyCalendar}
                onChange={(e) => set('notifyCalendar', e.target.checked)}
              />
            </>
          )}

          {step === 3 && (
            <>
              <InfoBox title="Sprawdź wprowadzone dane">
                <p>Przed wysłaniem możesz wrócić do dowolnego wcześniejszego kroku.</p>
              </InfoBox>
              <div>
                {summary.map(([label, value]) => (
                  <DetailRow key={label} label={label}>
                    {value || 'Brak'}
                  </DetailRow>
                ))}
              </div>
              <Notice tone="warning">
                Kliknięcie „Wyślij wniosek” zapisze tylko demonstracyjny status w tej przeglądarce. Nie stanowi
                rzeczywistego wniosku adopcyjnego.
              </Notice>
            </>
          )}
        </FormCard>
      </div>
    </>
  )
}