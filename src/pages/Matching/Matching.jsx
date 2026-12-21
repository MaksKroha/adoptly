import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, FormCard, PageHeader, RadioChip, Steps } from '../../components'
import { useStore } from '../../store.jsx'
import { QUESTIONS, STEPS } from './questions.js'

export default function Matching() {
  const { matching, update } = useStore()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(matching || {})
  const [touched, setTouched] = useState({})
  const navigate = useNavigate()

  const questions = QUESTIONS[step]
  const valid = questions.every(([key]) => answers[key])
  const last = step === STEPS.length - 1

  const choose = (key, value) => {
    const updated = { ...answers, [key]: value }
    setAnswers(updated)
    update({ matching: updated })
  }

  const clearAnswers = () => {
    setAnswers({})
    setTouched({})
    setStep(0)
    update({ matching: null })
  }

  const next = () => {
    if (!last) return setStep(step + 1)
    update({ matching: answers })
    navigate('/dopasowanie/wyniki')
  }

  // Shows "Wybierz jedną z odpowiedzi." once focus leaves an unanswered question
  const leave = (key) => (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setTouched({ ...touched, [key]: true })
  }

  return (
    <>
      <PageHeader
        title="Dopasowanie"
        description="Odpowiedz na cztery krótkie pytania. Pokażemy zwierzęta, które najlepiej pasują do Twojego domu."
      />
      <div className="narrow stack">
        <Steps steps={STEPS} current={step} />
        <FormCard
          title={STEPS[step]}
          subtitle={`Etap ${step + 1} z 4 · Twoje odpowiedzi zapisują się automatycznie.`}
          footer={
            <>
              <div className="row">
                {step === 0 ? (
                  <Button to="/zwierzeta" variant="secondary">Anuluj</Button>
                ) : (
                  <Button variant="secondary" onClick={() => setStep(step - 1)}>Wróć</Button>
                )}
                {Object.keys(answers).length > 0 && (
                  <Button variant="secondary" onClick={clearAnswers}>Wyczyść odpowiedzi</Button>
                )}
              </div>
              {valid ? (
                <Button onClick={next}>{last ? 'Pokaż dopasowania' : 'Dalej'}</Button>
              ) : (
                <p className="next-hint">Uzupełnij pola oznaczone *, aby przejść dalej</p>
              )}
            </>
          }
        >
          <small className="muted">
            <span className="required">*</span> Pola oznaczone * są wymagane
          </small>
          {questions.map(([key, label, options]) => (
            <fieldset key={key} className="fieldset" onBlur={leave(key)}>
              <legend className="label">
                {label} <span className="required">*</span>
              </legend>
              <div className="row">
                {options.map(([value, text]) => (
                  <RadioChip
                    key={value}
                    name={key}
                    label={text}
                    checked={answers[key] === value}
                    onChange={() => choose(key, value)}
                  />
                ))}
              </div>
              {touched[key] && !answers[key] && <p className="field-error">Wybierz jedną z odpowiedzi.</p>}
            </fieldset>
          ))}
        </FormCard>
      </div>
    </>
  )
}