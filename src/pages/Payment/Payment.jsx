import { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Button, ChoiceGroup, DetailRow, FormCard, FormField, FundraiserProgress, InfoBox, MessageCard, Notice, PageHeader,
  RadioChip,
} from '../../components'
import { collected, findFundraiser, money } from '../../data.js'
import { useStore } from '../../store.jsx'
import NotFound from '../NotFound'

const amountOptions = [
  ...[30, 50, 100].map((value) => ({ value, label: money(value) })),
  { value: 'other', label: 'Inna kwota' },
]

const methods = [
  ['blik', 'BLIK (demonstracja)'],
  ['card', 'Karta (demonstracja)'],
]

export default function Payment() {
  const { id } = useParams()
  const { donations, update, notify } = useStore()
  const [amount, setAmount] = useState(100)
  const [ownAmount, setOwnAmount] = useState('')
  const [method, setMethod] = useState('blik')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [paid, setPaid] = useState(null)

  const fundraiser = findFundraiser(id)
  if (!fundraiser) return <NotFound />

  const confirm = () => {
    const value = amount === 'other' ? Number(ownAmount) : amount
    if (!Number.isInteger(value) || value < 1 || value > 10000) {
      return setError('Podaj prawidłową kwotę od 1 do 10 000 zł.')
    }
    if (method === 'blik' && !/^\d{6}$/.test(code)) {
      return setError('Wpisz sześć cyfr demonstracyjnego kodu BLIK.')
    }
    update((s) => ({ donations: { ...s.donations, [id]: (s.donations[id] || 0) + value } }))
    notify(
      'payment', '♡', 'Wpłata zapisana (demonstracja)',
      `Testowa wpłata ${money(value)} na cel „${fundraiser.title}”. Nie pobrano prawdziwych pieniędzy.`,
      `/zbiorki/${id}`
    )
    setPaid(value)
  }

  if (paid) {
    return (
      <div className="narrow">
        <MessageCard
          icon="✓"
          tag="Potwierdzenie demonstracyjne"
          title="Symulacja zakończona"
          actions={
            <>
              <Button to="/">Wróć na ekran główny</Button>
              <Button to="/zbiorki" variant="secondary">Pozostałe zbiórki</Button>
            </>
          }
          note="Pieniądze nie zostały przesłane. Jest to wyłącznie test zachowania interfejsu."
        >
          <p>
            W prototypie zapisano testową wpłatę <strong>{money(paid)}</strong> na cel{' '}
            <strong>{fundraiser.title}</strong>.
          </p>
          <InfoBox title="Podsumowanie">
            <div>
              <DetailRow label="Kwota testowa">{money(paid)}</DetailRow>
              <DetailRow label="Wynik">Powodzenie w symulacji</DetailRow>
            </div>
            <FundraiserProgress collected={collected(fundraiser, donations)} goal={fundraiser.goal} />
          </InfoBox>
        </MessageCard>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Symulacja wpłaty"
        description="Wybierz kwotę i zobacz komunikat o wyniku działania."
        crumbs={[
          { label: 'Zbiórki', to: '/zbiorki' },
          { label: fundraiser.title, to: `/zbiorki/${id}` },
          { label: 'Wpłata' },
        ]}
      />
      <div className="narrow">
        <FormCard
          tag="Tryb demonstracyjny"
          tagTone="peach"
          title={`Wsparcie: ${fundraiser.title}`}
          subtitle="Ta interakcja nie wykorzystuje prawdziwych pieniędzy i nie łączy się z systemem płatniczym."
          footer={
            <>
              <Button to={`/zbiorki/${id}`} variant="secondary">Wróć do zbiórki</Button>
              <Button onClick={confirm}>Potwierdź symulację</Button>
            </>
          }
        >
          <ChoiceGroup
            label="Wybierz kwotę"
            variant="soft"
            options={amountOptions}
            value={amount}
            onChange={(value) => {
              setAmount(value)
              setError('')
            }}
          />
          {amount === 'other' && (
            <FormField
              label="Własna kwota w złotych"
              type="number"
              min="1"
              max="10000"
              value={ownAmount}
              onChange={(e) => setOwnAmount(e.target.value)}
              hint="Wpisz kwotę od 1 do 10 000 zł."
            />
          )}
          <fieldset className="fieldset">
            <legend className="label">Metoda symulacji</legend>
            <div className="row">
              {methods.map(([value, label]) => (
                <RadioChip
                  key={value}
                  name="method"
                  label={label}
                  checked={method === value}
                  onChange={() => {
                    setMethod(value)
                    setError('')
                  }}
                />
              ))}
            </div>
          </fieldset>
          {method === 'blik' ? (
            <FormField
              label="Kod demonstracyjny, 6 cyfr"
              inputMode="numeric"
              maxLength="6"
              autoComplete="off"
              placeholder="Np. 123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              hint="Użyj sześciu dowolnych cyfr testowych. Nie wpisuj prawdziwego kodu BLIK."
            />
          ) : (
            <InfoBox title="Symulacja płatności kartą" tone="peach">
              <p>
                W tej wersji nie zbieramy numeru karty ani innych danych płatniczych. Wystarczy potwierdzić testową
                operację.
              </p>
            </InfoBox>
          )}
          {error && <Notice tone="error">{error}</Notice>}
        </FormCard>
      </div>
    </>
  )
}
