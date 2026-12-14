import { Button, MessageCard } from '../../components'

export default function NotFound() {
  return (
    <div className="narrow">
      <MessageCard title="Nie znaleziono ekranu" actions={<Button to="/">Strona główna</Button>}>
        <p>Sprawdź link lub wróć na stronę główną prototypu.</p>
      </MessageCard>
    </div>
  )
}
