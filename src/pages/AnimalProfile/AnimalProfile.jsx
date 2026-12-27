import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Button, Notice, PageHeader, SummaryCard } from '../../components'
import { animalTone, findAnimal, sizeLabel, yesNo } from '../../data.js'
import { isActiveStatus, STATUS, useStore } from '../../store.jsx'
import NotFound from '../NotFound'

export default function AnimalProfile() {
  const { id } = useParams()
  const {
    application,
    applications = [],
    surveyDrafts = {},
    clearSurveyDraft,
    addRecentlyViewed,
  } = useStore()
  const animal = findAnimal(id)

  useEffect(() => {
    if (animal?.id) {
      addRecentlyViewed(animal.id)
    }
  }, [animal?.id])

  if (!animal) return <NotFound />

  const isAdopted =
    animal.adopted ||
    applications.some((app) => app.animalId === id && app.status === STATUS.adopted)

  const hasActiveApplication = application && isActiveStatus(application.status)
  const draft = surveyDrafts[id]

  let notice = null
  let mainAction = <Button to={`/ankieta/${id}`} full>Wypełnij ankietę przedadopcyjną</Button>

  if (isAdopted) {
    notice = `${animal.name} został już adoptowany i znalazł nowy dom. Dziękujemy za zainteresowanie!`
    mainAction = <Button disabled full>Już adoptowany</Button>
  } else if (!animal.available) {
    notice = 'Ten podopieczny czeka na zakończenie badań. Wniosek adopcyjny jest obecnie niedostępny.'
    mainAction = <Button disabled full>Adopcja obecnie niedostępna</Button>
  } else if (hasActiveApplication) {
    notice = 'Na koncie jest już jeden aktywny wniosek. Kolejnego nie można rozpocząć.'
    mainAction = <Button to="/moje-konto" variant="secondary" full>Zobacz aktywny wniosek</Button>
  } else if (draft) {
    notice = `Masz rozpoczętą ankietę dla ${animal.name} (etap ${draft.step + 1} z 4). Możesz ją kontynuować albo usunąć szkic.`
    mainAction = (
      <>
        <Button to={`/ankieta/${id}`} full>Kontynuuj ankietę</Button>
        <Button variant="secondary" full onClick={() => clearSurveyDraft(id)}>
          Anuluj szkic i zacznij od nowa
        </Button>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title={animal.name}
        description="Profil zwierzęcia i dostępność do adopcji."
        crumbs={[{ label: 'Zwierzęta', to: '/zwierzeta' }, { label: animal.name }]}
      />
      <div className="detail-grid">
        <img className="detail-photo" src={animal.image} alt={`Ilustracja zwierzęcia ${animal.name}`} />
        <SummaryCard
          tag={isAdopted ? 'Adoptowany' : animal.status}
          tagTone={isAdopted ? 'gray' : animalTone(animal)}
          title="Informacje o zwierzęciu"
          description={animal.description}
          rows={[
            ['Wiek', animal.age],
            ['Wielkość', sizeLabel[animal.size]],
            ['Dzieci w domu', yesNo(animal.children)],
            ['Inne zwierzęta', animal.otherAnimals],
          ]}
          actions={
            <>
              {mainAction}
              <Button to="/zwierzeta" variant="secondary" full>Wróć do katalogu</Button>
            </>
          }
        >
          {notice && <Notice tone="warning">{notice}</Notice>}
        </SummaryCard>
      </div>
    </>
  )
}