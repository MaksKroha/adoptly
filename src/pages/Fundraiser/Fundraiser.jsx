import { useParams } from 'react-router-dom'
import { Button, DetailRow, FundraiserProgress, InfoBox, PageHeader, SummaryCard } from '../../components'
import { collected, findAnimal, findFundraiser, money } from '../../data.js'
import { useStore } from '../../store.jsx'
import NotFound from '../NotFound'

export default function Fundraiser() {
  const { id } = useParams()
  const { donations } = useStore()
  const fundraiser = findFundraiser(id)
  if (!fundraiser) return <NotFound />

  const total = collected(fundraiser, donations)

  return (
    <>
      <PageHeader
        title={fundraiser.title}
        description="Cel zbiórki, stan postępu oraz możliwość pomocy w trybie demonstracyjnym."
        crumbs={[{ label: 'Zbiórki', to: '/zbiorki' }, { label: fundraiser.title }]}
      />
      <div className="detail-grid">
        <div className="stack">
          <img className="detail-photo" src={fundraiser.image} alt="Portret podopiecznego" />
          <InfoBox title="Dlaczego zbieramy środki?">
            <p>{fundraiser.description}</p>
            <p>
              Podopieczny: <strong>{findAnimal(fundraiser.animalId).name}</strong>. Wszystkie informacje w prototypie
              są przykładowe.
            </p>
          </InfoBox>
        </div>
        <SummaryCard
          tag={fundraiser.urgent ? 'Pilna' : 'Standardowa'}
          tagTone={fundraiser.urgent ? 'peach' : 'gray'}
          title="Postęp zbiórki"
          description="Twój wybór może pomóc w osiągnięciu celu."
          actions={
            <Button to={`/zbiorki/${id}/wplata`} variant="peach" full>
              Wesprzyj zbiórkę
            </Button>
          }
          note="Nie jest pobierana żadna rzeczywista płatność."
        >
          <FundraiserProgress collected={total} goal={fundraiser.goal} />
          <div>
            <DetailRow label="Cel">{money(fundraiser.goal)}</DetailRow>
            <DetailRow label="Dotychczas zebrano">{money(total)}</DetailRow>
          </div>
        </SummaryCard>
      </div>
    </>
  )
}
