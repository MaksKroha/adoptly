import { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Button,
  ChoiceGroup,
  DetailRow,
  FormCard,
  FormField,
  FundraiserProgress,
  InfoBox,
  MessageCard,
  Notice,
  PageHeader,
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
  ['blik', 'BLIK'],
  ['card', 'Karta płatnicza'],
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

  const totalCollected = collected(fundraiser, donations)
  const isGoalReached = totalCollected >= fundraiser.goal

  const confirm = () => {
    const value = amount === 'other' ? Number(ownAmount) : amount
    if (!Number.isInteger(value) || value < 1 || value > 10000) {
      return setError('Podaj prawidłową kwotę od 1 do 10 000 zł.')
    }
    if (method === 'blik' && !/^\d{6}$/.test(code)) {
      return setError('Wpisz sześciocyfrowy kod BLIK.')
    }
    update((s) => ({ donations: { ...s.donations, [id]: (s.donations[id] || 0) + value } }))
    notify(
      'payment',
      '♡',
      'Dziękujemy za wsparcie',
      `Wpłata ${money(value)} na cel „${fundraiser.title}” została zaksięgowana.`,
      `/zbiorki/${id}`
    )
    setPaid(value)
  }

  if (paid) {
    return (
      <div className="narrow">
        <MessageCard
          icon="✓"
          tag="Potwierdzenie wpłaty"
          title="Dziękujemy za pomoc"
          actions={
            <>
              <Button to="/">Wróć na ekran główny</Button>
              <Button to="/zbiorki" variant="secondary">Pozostałe zbiórki</Button>
            </>
          }
        >
          <p>
            Twoja wpłata <strong>{money(paid)}</strong> na cel <strong>{fundraiser.title}</strong> została zapisana.
          </p>
          {isGoalReached && (
            <InfoBox tone="mint" title="Cel zbiórki został osiągnięty!">
              <p>
                Dziękujemy za przekroczenie celu ({Math.round((totalCollected / fundraiser.goal) * 100)}%)! Każda
                dodatkowa złotówka nadal wspiera opiekę nad podopiecznym.
              </p>
            </InfoBox>
          )}
          <InfoBox title="Podsumowanie">
            <div>
              <DetailRow label="Kwota">{money(paid)}</DetailRow>
              <DetailRow label="Status">Zaksięgowana</DetailRow>
            </div>
            <FundraiserProgress collected={totalCollected} goal={fundraiser.goal} />
          </InfoBox>
        </MessageCard>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Wesprzyj zbiórkę"
        description="Wybierz kwotę i metodę płatności."
        crumbs={[
          { label: 'Zbiórki', to: '/zbiorki' },
          { label: fundraiser.title, to: `/zbiorki/${id}` },
          { label: 'Wpłata' },
        ]}
      />
      <div className="narrow">
        <FormCard
          tag={isGoalReached ? 'Cel osiągnięty' : 'Bezpieczna płatność'}
          tagTone="mint"
          title={`Wsparcie: ${fundraiser.title}`}
          subtitle="Każda złotówka pomaga w leczeniu i opiece nad podopiecznymi."
          footer={
            <>
              <Button to={`/zbiorki/${id}`} variant="secondary">Wróć do zbiórki</Button>
              <Button onClick={confirm}>
                Wpłać {amount === 'other' ? (ownAmount ? `${ownAmount} zł` : '') : money(amount)}
              </Button>
            </>
          }
        >
          {isGoalReached && (
            <InfoBox tone="mint" title="Dziękujemy! Cel zbiórki został już przekroczony">
              <p>Nadal możesz przekazać wsparcie na dalszą opiekę i leczenie.</p>
            </InfoBox>
          )}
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
            <legend className="label">Metoda płatności</legend>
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
              label="Kod BLIK (6 cyfr)"
              inputMode="numeric"
              maxLength="6"
              autoComplete="off"
              placeholder="Np. 123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          ) : (
            <InfoBox title="Płatność kartą" tone="mint">
              <p>Po kliknięciu przycisku poniżej płatność zostanie potwierdzona.</p>
            </InfoBox>
          )}
          {error && <Notice tone="error">{error}</Notice>}
        </FormCard>
      </div>
    </>
  )
}