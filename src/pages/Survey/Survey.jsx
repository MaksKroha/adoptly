import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Button,
  Checkbox,
  DetailRow,
  FormCard,
  FormField,
  InfoBox,
  MessageCard,
  Modal,
  PageHeader,
  Steps,
} from '../../components'
import { findAnimal } from '../../data.js'
import { isActiveStatus, STATUS, useStore } from '../../store.jsx'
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
  if (step === 2 && !f.photo) errors.photo = 'Dodaj zdjęcie lub skorzystaj z przykładowego.'
  return errors
}

const hasAnyInput = (form) =>
  Object.entries(form).some(([key, value]) => key !== 'notifyCalendar' && Boolean(value))

export default function Survey() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    application,
    applications = [],
    lastSurvey,
    surveyDrafts = {},
    saveSurveyDraft,
    clearSurveyDraft,
    update,
    notify,
  } = useStore()

  const animal = findAnimal(id)
  const existingDraft = surveyDrafts[id]

  const [step, setStep] = useState(existingDraft?.step ?? 0)
  const [form, setForm] = useState(existingDraft?.form ? { ...emptyForm, ...existingDraft.form } : emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  // Automatycznie zapisuj szkic, dopóki wniosek nie został wysłany
  useEffect(() => {
    if (!animal || sent) return
    if (hasAnyInput(form) || step > 0) {
      saveSurveyDraft(animal.id, {
        animalName: animal.name,
        step,
        form,
      })
    }
  }, [step, form, animal?.id, sent])

  if (!animal) return <NotFound />

  if (sent) {
    return (
      <div className="narrow">
        <MessageCard
          icon="✓"
          title="Wniosek został wysłany"
          actions={<Button to="/moje-konto">Zobacz status wniosku</Button>}
        >
          <p>Dziękujemy za złożenie ankiety przedadopcyjnej. Możesz sprawdzić jej aktualny status w swoim koncie.</p>
          <InfoBox title="Potwierdzenie">
            <div>
              <DetailRow label="Numer wniosku">{application.number}</DetailRow>
              <DetailRow label="Zwierzę">{application.animalName}</DetailRow>
              <DetailRow label="Status">{application.status}</DetailRow>
            </div>
          </InfoBox>
        </MessageCard>
      </div>
    )
  }

  const hasActiveApplication = application && isActiveStatus(application.status)

  const isAdopted =
    animal.adopted ||
    applications.some((app) => app.animalId === id && app.status === STATUS.adopted)

  if (isAdopted || !animal.available || hasActiveApplication) {
    return (
      <div className="narrow">
        {isAdopted ? (
          <MessageCard title="Zwierzę zostało już adoptowane" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
            <p>{animal.name} znalazł już nowy dom i ankieta nie jest już aktywna.</p>
          </MessageCard>
        ) : animal.available ? (
          <MessageCard title="Masz już aktywny wniosek" actions={<Button to="/moje-konto">Przejdź do mojego konta</Button>}>
            <p>W jednym czasie można mieć tylko jeden aktywny wniosek adopcyjny. Sprawdź jego status w swoim panelu.</p>
          </MessageCard>
        ) : (
          <MessageCard title="Wniosek niedostępny" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
            <p>{animal.name} przechodzi obecnie badania weterynaryjne.</p>
          </MessageCard>
        )}
      </div>
    )
  }

  if (!animal.available || hasActiveApplication) {
    return (
      <div className="narrow">
        {animal.adopted ? (
          <MessageCard title="Zwierzę zostało już adoptowane" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
            <p>{animal.name} znalazł już nowy dom i ankieta nie jest już aktywna.</p>
          </MessageCard>
        ) : animal.available ? (
          <MessageCard title="Masz już aktywny wniosek" actions={<Button to="/moje-konto">Przejdź do mojego konta</Button>}>
            <p>W jednym czasie można mieć tylko jeden aktywny wniosek adopcyjny. Sprawdź jego status w swoim panelu.</p>
          </MessageCard>
        ) : (
          <MessageCard title="Wniosek niedostępny" actions={<Button to="/zwierzeta">Wróć do katalogu</Button>}>
            <p>{animal.name} przechodzi obecnie badania weterynaryjne.</p>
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

  const resetDraft = () => {
    clearSurveyDraft(animal.id)
    setForm(emptyForm)
    setStep(0)
    setErrors({})
  }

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
    const count = applications.length || (application ? Number(application.number.slice(-3)) : 0)
    const number = `ADP-${String(count + 1).padStart(3, '0')}`

    // Losowy status wniosku: 45% Zaakceptowany, 30% Odrzucony, 25% W trakcie rozpatrywania
    const roll = Math.random()
    let status = STATUS.pending
    let reason = ''
    if (roll < 0.45) {
      status = STATUS.accepted
    } else if (roll < 0.75) {
      status = STATUS.rejected
      const reasons = [
        'Niewystarczające warunki mieszkaniowe dla psa o dużej aktywności.',
        'Zbyt długi czas spędzany przez zwierzę samotnie w domu.',
        'Wybrano inną rodzinę, która wcześniej złożyła wniosek dla tego podopiecznego.',
      ]
      reason = reasons[Math.floor(Math.random() * reasons.length)]
    }

    const newApp = {
      number,
      animalId: animal.id,
      animalName: animal.name,
      name: form.name,
      email: form.email,
      notifyCalendar: form.notifyCalendar,
      submittedAt: new Date().toISOString(),
      status,
      reason,
    }

    update((s) => {
      const nextDrafts = { ...(s.surveyDrafts || {}) }
      delete nextDrafts[animal.id]
      return {
        application: newApp,
        applications: [newApp, ...(s.applications || [])],
        surveyDrafts: nextDrafts,
        lastSurvey: form,
        walk: null,
        settings: { ...s.settings, walk: form.notifyCalendar },
      }
    })

    const notifText =
      status === STATUS.accepted
        ? `Wniosek ${number} (${animal.name}) został zaakceptowany! Możesz teraz zarezerwować spacer zapoznawczy.`
        : status === STATUS.rejected
          ? `Wniosek ${number} (${animal.name}) został odrzucony. Powód: ${reason}`
          : `Wniosek ${number} (${animal.name}) czeka na decyzję schroniska.`

    notify(
      'application',
      status === STATUS.accepted ? '✓' : status === STATUS.rejected ? '✕' : '✎',
      status,
      notifText,
      '/moje-konto'
    )
    setConfirmOpen(false)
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
              Etap {step + 1} z 4 · {animal.name} · Postęp zapisuje się automatycznie
              {step < 3 && (
                <>
                  {' '}· Pola oznaczone <span className="required">*</span> są wymagane
                </>
              )}
            </>
          }
          footer={
            <>
              <div className="row">
                {step === 0 ? (
                  <Button variant="secondary" onClick={() => navigate(`/zwierzeta/${id}`)}>
                    Wyjdź i dokończ później
                  </Button>
                ) : (
                  <Button variant="secondary" onClick={() => setStep(step - 1)}>
                    Wróć
                  </Button>
                )}
                {(hasAnyInput(form) || step > 0) && (
                  <Button variant="secondary" onClick={resetDraft}>
                    Anuluj i zacznij od nowa
                  </Button>
                )}
              </div>
              {step === 3 ? (
                <Button onClick={() => setConfirmOpen(true)}>Wyślij wniosek</Button>
              ) : (
                <Button onClick={next}>Dalej</Button>
              )}
            </>
          }
        >
          {step === 0 && (
            <>
              {lastSurvey && !hasAnyInput(form) && (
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
                <p>Twoje dane ułatwiają schronisku kontakt i dobranie najlepszego terminu rozmowy oraz spaceru.</p>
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
                <p>Dodaj zdjęcie miejsca, w którym zamieszka zwierzak, albo użyj przykładowego zdjęcia.</p>
              </InfoBox>
              <FormField
                label="Dodaj zdjęcie"
                required
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => e.target.files[0] && set('photo', e.target.files[0].name)}
                hint="Format JPG, PNG lub WEBP, maksymalnie 5 MB."
                error={errors.photo}
              />
              <Button variant="secondary" onClick={() => set('photo', 'Przykładowe zdjęcie mieszkania')}>
                Użyj przykładowego zdjęcia
              </Button>
              {form.photo && (
                <InfoBox>
                  <div className="row-between">
                    <p><strong>Dodane materiały:</strong> {form.photo}</p>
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
                  <DetailRow key={label} label={label}>{value || 'Brak'}</DetailRow>
                ))}
              </div>
            </>
          )}
        </FormCard>
      </div>

      {confirmOpen && (
        <Modal
          title="Czy na pewno chcesz wysłać wniosek?"
          onClose={() => setConfirmOpen(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
                Wróć do sprawdzenia
              </Button>
              <Button onClick={submit}>Tak, wyślij wniosek</Button>
            </>
          }
        >
          <p>
            Po wysłaniu wniosek dotyczący zwierzęcia <strong>{animal.name}</strong> trafi do schroniska do rozpatrzenia.
          </p>
        </Modal>
      )}
    </>
  )
}