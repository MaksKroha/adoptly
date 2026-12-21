import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Button, Notice, PageHeader, SummaryCard } from '../../components'
import { animalTone, findAnimal, sizeLabel, yesNo } from '../../data.js'
import { STATUS, useStore } from '../../store.jsx'
import NotFound from '../NotFound'

export default function AnimalProfile() {
  const { id } = useParams()
  const { application, addRecentlyViewed } = useStore()
  const animal = findAnimal(id)

  useEffect(() => {
    if (animal?.id) {
      addRecentlyViewed(animal.id)
    }
  }, [animal?.id])

  if (!animal) return <NotFound />

  // A rejected application does not block a new one
  const hasApplication = application && application.status !== STATUS.rejected

  let notice = null
  let mainAction = <Button to={`/ankieta/${id}`} full>Wypełnij ankietę przedadopcyjną</Button>
  if (animal.adopted) {
    notice = `${animal.name} został już adoptowany i znalazł nowy dom. Dziękujemy za zainteresowanie!`
    mainAction = <Button disabled full>Już adoptowany</Button>
  } else if (!animal.available) {
    notice = 'Ten podopieczny czeka na zakończenie badań. Wniosek adopcyjny jest obecnie niedostępny.'
    mainAction = <Button disabled full>Adopcja obecnie niedostępna</Button>
  } else if (hasApplication) {
    notice = 'Na koncie jest już jeden aktywny wniosek. Kolejnego nie można rozpocząć.'
    mainAction = <Button to="/moje-konto" variant="secondary" full>Zobacz aktywny wniosek</Button>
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
          tag={animal.status}
          tagTone={animalTone(animal)}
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