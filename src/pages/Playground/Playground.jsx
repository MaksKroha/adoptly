import { useState } from 'react'
import {
  AnimalBox,
  Button,
  Card,
  Checkbox,
  ChoiceButton,
  ChoiceGroup,
  CompareTray,
  DetailRow,
  FormCard,
  FormField,
  FundraiserCard,
  FundraiserProgress,
  MatchDetails,
  NotificationItem,
  PetCard,
  SummaryCard,
  TestPanel,
  InfoBox,
  MessageCard,
  Modal,
  Notice,
  PageHeader,
  ProgressBar,
  RadioChip,
  Steps,
  Tag,
} from '../../components'
import './Playground.css'

const applicationSteps = [
  { label: 'Wniosek wysłany', note: '22 lis' },
  { label: 'Rozpatrywanie', note: 'Trwa' },
  { label: 'Decyzja', note: 'Oczekuje' },
  { label: 'Spacer zapoznawczy', note: 'Po akceptacji' },
  { label: 'Adopcja', note: 'Po spacerze' },
]

const rejectedSteps = [
  { label: 'Wniosek wysłany', note: '22 lis' },
  { label: 'Rozpatrywanie', note: 'Zakończone' },
  { label: 'Decyzja', note: 'Odrzucony' },
  { label: 'Spacer zapoznawczy', note: 'Niedostępny' },
  { label: 'Adopcja', note: 'Niedostępna' },
]

const walkSteps = [
  { label: 'Ankieta', note: 'Wybierz dostępne zwierzę i wyślij ankietę przedadopcyjną.' },
  { label: 'Akceptacja schroniska', note: 'Schronisko sprawdza wniosek i podejmuje decyzję.' },
  { label: 'Spacer zapoznawczy', note: 'Po akceptacji wybierasz dzień i godzinę spaceru.' },
]

const amounts = ['30 zł', '50 zł', '100 zł', 'Inna kwota']
const days = [
  { day: 'NIEDZ.', date: '22 lis', closed: true },
  { day: 'PON.', date: '23 lis', closed: true },
  { day: 'WT.', date: '24 lis' },
  { day: 'ŚR.', date: '25 lis' },
  { day: 'CZW.', date: '26 lis' },
]
const slots = ['10:00', '11:30', '13:00', '14:30', '16:00']
const sorting = ['Wszystkie', 'Pilne', 'Najbliżej celu']

const pets = [
  { name: 'Reks', image: '/animals/reks.png', status: 'Dostępny', meta: 'Pies · Duży · 3 lata', description: 'Spokojny, towarzyski' },
  { name: 'Luna', image: '/animals/luna.png', status: 'Dostępna', meta: 'Pies · Średni · 2 lata', description: 'Ciekawska, energiczna' },
  { name: 'Maks', image: '/animals/maks.png', status: 'W trakcie badań', statusTone: 'alert', meta: 'Pies · Duży · 5 lat', description: 'Nieśmiały, wymaga spokoju' },
  { name: 'Nela', image: '/animals/nela.png', status: 'Dostępna', meta: 'Kot · Mały · 1 rok', description: 'Przyjazna, aktywna' },
]

const fundraisers = [
  { title: 'Leczenie Reksa', image: '/animals/reks.png', tag: 'Pilna', tagTone: 'peach', description: 'Wsparcie leczenia i rehabilitacji Reksa po zabiegu.', collected: 12450, goal: 20000 },
  { title: 'Opieka weterynaryjna Neli', image: '/animals/nela.png', tag: 'Standardowa', tagTone: 'gray', description: 'Badania kontrolne oraz niezbędne leczenie Neli.', collected: 6300, goal: 9000 },
  { title: 'Diagnostyka Maksa', image: '/animals/maks.png', tag: 'Pilna', tagTone: 'peach', description: 'Sfinansowanie badań i konsultacji weterynaryjnych.', collected: 2700, goal: 11000 },
]

const walkDays = [
  { value: '22', label: <><small>NIEDZ.</small>22 lis</>, disabled: true },
  { value: '23', label: <><small>PON.</small>23 lis</>, disabled: true },
  { value: '24', label: <><small>WT.</small>24 lis</> },
  { value: '25', label: <><small>ŚR.</small>25 lis</> },
  { value: '26', label: <><small>CZW.</small>26 lis</> },
  { value: '27', label: <><small>PT.</small>27 lis</> },
  { value: '28', label: <><small>SOB.</small>28 lis</> },
]

function Section({ title, children }) {
  return (
    <section className="playground-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default function Playground() {
  const [amount, setAmount] = useState('Inna kwota')
  const [day, setDay] = useState('24 lis')
  const [slot, setSlot] = useState('10:00')
  const [sort, setSort] = useState('Wszystkie')
  const [modalOpen, setModalOpen] = useState(false)
  const [compared, setCompared] = useState(['Reks', 'Maks'])
  const [walkDay, setWalkDay] = useState('24')
  const [payAmount, setPayAmount] = useState('')

  const toggleCompare = (name) =>
    setCompared((current) => (current.includes(name) ? current.filter((n) => n !== name) : [...current, name]))

  return (
    <>
      <PageHeader
        title="Playground"
        description="Wszystkie wspólne komponenty w jednym miejscu. Header i Footer są na każdej stronie."
      />

      <Section title="Button">
        <div className="playground-row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="peach">Peach</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" disabled>
            Secondary disabled
          </Button>
          <Button to="/zwierzeta" variant="secondary">
            Link
          </Button>
        </div>
        <div className="playground-row">
          <Button small>Small</Button>
          <Button small variant="secondary">
            Small secondary
          </Button>
        </div>
        <Button full>Full width</Button>
      </Section>

      <Section title="Tag">
        <div className="playground-row">
          <Tag>Dostępny</Tag>
          <Tag tone="peach">W trakcie badań</Tag>
          <Tag tone="gray">Tylko do testów</Tag>
          <Tag tone="alert">W trakcie badań</Tag>
        </div>
      </Section>

      <Section title="Card">
        <div className="playground-grid">
          <Card>
            <h3>Zwykła karta</h3>
            <p>Biały blok z obramowaniem i cieniem.</p>
          </Card>
          <Card flush>
            <div className="playground-image" />
            <p className="playground-flush-text">Karta flush, np. ze zdjęciem zwierzęcia na górze.</p>
          </Card>
        </div>
      </Section>

      <Section title="InfoBox">
        <div className="playground-grid">
          <InfoBox title="Po co te informacje?">
            <p>Dane służą wyłącznie do demonstracyjnego wniosku.</p>
          </InfoBox>
          <InfoBox title="Status adopcyjny ma znaczenie" tone="peach">
            <p>Zwierzę w trakcie badań może być porównywane.</p>
          </InfoBox>
        </div>
      </Section>

      <Section title="Notice">
        <div className="playground-stack">
          <Notice>Tryb demonstracyjny: rezerwacja jest zapisana tylko w tej przeglądarce.</Notice>
          <Notice tone="warning">Ten podopieczny czeka na zakończenie badań.</Notice>
          <Notice tone="error">Podaj prawidłową kwotę od 1 do 10 000 zł.</Notice>
        </div>
      </Section>

      <Section title="FormField">
        <div className="playground-grid">
          <FormField label="Imię i nazwisko" required placeholder="Np. Marta Nowak" />
          <FormField
            label="Adres e-mail"
            required
            type="email"
            placeholder="Np. marta@example.com"
            error="Wpisz poprawny adres e-mail."
          />
          <FormField
            label="Rodzaj mieszkania"
            options={[
              { value: '', label: 'Wybierz' },
              { value: 'mieszkanie', label: 'Mieszkanie' },
              { value: 'dom', label: 'Dom' },
            ]}
          />
          <FormField label="Własna kwota w złotych" hint="Wpisz kwotę od 1 do 10 000 zł." />
          <FormField label="Dodatkowe informacje" multiline placeholder="Napisz kilka słów" />
        </div>
      </Section>

      <Section title="Checkbox">
        <div className="playground-stack">
          <Checkbox label="Porównaj" />
          <Checkbox label="Status wniosku" hint="Wysłanie wniosku i decyzja schroniska." defaultChecked />
          <Checkbox label="W aplikacji" hint="Zawsze włączone." defaultChecked disabled />
        </div>
      </Section>

      <Section title="RadioChip">
        <div className="playground-row">
          <RadioChip name="method" label="BLIK (demonstracja)" defaultChecked />
          <RadioChip name="method" label="Karta (demonstracja)" />
        </div>
      </Section>

      <Section title="ChoiceButton">
        <div className="playground-columns-4">
          {amounts.map((value) => (
            <ChoiceButton key={value} variant="soft" selected={amount === value} onClick={() => setAmount(value)}>
              {value}
            </ChoiceButton>
          ))}
        </div>
        <div className="playground-columns-5">
          {days.map(({ day: name, date, closed }) => (
            <ChoiceButton key={date} disabled={closed} selected={day === date} onClick={() => setDay(date)}>
              <small>{name}</small>
              {date}
            </ChoiceButton>
          ))}
        </div>
        <div className="playground-columns-5">
          {slots.map((time) => (
            <ChoiceButton key={time} disabled={time === '11:30'} selected={slot === time} onClick={() => setSlot(time)}>
              {time}
            </ChoiceButton>
          ))}
        </div>
        <div className="playground-row">
          {sorting.map((value) => (
            <ChoiceButton key={value} selected={sort === value} onClick={() => setSort(value)}>
              {value}
            </ChoiceButton>
          ))}
        </div>
      </Section>

      <Section title="Steps">
        <div className="playground-stack">
          <Steps steps={['O Tobie', 'Warunki', 'Załączniki', 'Podsumowanie']} current={1} />
          <Card>
            <Steps variant="timeline" steps={applicationSteps} current={1} />
          </Card>
          <Card>
            <Steps variant="timeline" steps={rejectedSteps} current={2} rejected />
          </Card>
          <Steps variant="cards" steps={walkSteps} current={1} />
        </div>
      </Section>

      <Section title="DetailRow">
        <Card>
          <DetailRow label="Podopieczny">Reks</DetailRow>
          <DetailRow label="Wnioskodawca">Marta Nowak</DetailRow>
          <DetailRow label="Status">
            <Tag tone="peach">W trakcie rozpatrywania</Tag>
          </DetailRow>
        </Card>
      </Section>

      <Section title="ProgressBar">
        <Card className="playground-stack">
          <ProgressBar value={12450} max={20000} label="Postęp zbiórki" />
          <ProgressBar value={2700} max={11000} label="Postęp zbiórki" />
        </Card>
      </Section>

      <Section title="MessageCard">
        <div className="playground-grid">
          <MessageCard title="Brak wyników" actions={<Button variant="secondary">Wyczyść filtry</Button>}>
            <p>Te kryteria nie wskazują żadnego zwierzęcia. Wyczyść filtry i spróbuj ponownie.</p>
          </MessageCard>
          <MessageCard
            icon="✓"
            tag="Potwierdzenie demonstracyjne"
            title="Symulacja zakończona"
            note="Pieniądze nie zostały przesłane."
            actions={
              <>
                <Button>Wróć na ekran główny</Button>
                <Button variant="secondary">Pozostałe zbiórki</Button>
              </>
            }
          >
            <p>W prototypie zapisano testową wpłatę 100 zł na cel Leczenie Reksa.</p>
            <InfoBox title="Podsumowanie">
              <DetailRow label="Kwota testowa">100 zł</DetailRow>
              <DetailRow label="Wynik">Powodzenie w symulacji</DetailRow>
            </InfoBox>
          </MessageCard>
        </div>
      </Section>

      <Section title="Modal">
        <div className="playground-row">
          <Button onClick={() => setModalOpen(true)}>Otwórz modal</Button>
        </div>
        {modalOpen && (
          <Modal
            title="Odwołać spacer?"
            onClose={() => setModalOpen(false)}
            actions={
              <>
                <Button onClick={() => setModalOpen(false)}>Tak, odwołaj spacer</Button>
                <Button variant="secondary" onClick={() => setModalOpen(false)}>
                  Nie, zostaw rezerwację
                </Button>
              </>
            }
          >
            <p>Rezerwacja na wtorek, 24 listopada 2026, godz. 10:00 zostanie anulowana.</p>
          </Modal>
        )}
      </Section>
      <h1 className="playground-group-title">Complex</h1>

      <Section title="FundraiserCard">
        <div className="playground-cards">
          {fundraisers.map((fundraiser) => (
            <FundraiserCard key={fundraiser.title} {...fundraiser} to="/zbiorki" />
          ))}
        </div>
      </Section>

      <Section title="FundraiserProgress">
        <Card>
          <FundraiserProgress collected={12450} goal={20000} />
        </Card>
      </Section>

      <Section title="PetCard">
        <div className="playground-cards">
          {pets.map((pet) => (
            <PetCard
              key={pet.name}
              {...pet}
              to="/zwierzeta"
              compared={compared.includes(pet.name)}
              compareDisabled={!compared.includes(pet.name) && compared.length === 2}
              onCompare={() => toggleCompare(pet.name)}
            />
          ))}
        </div>
      </Section>

      <Section title="CompareTray">
        <CompareTray selected={compared} onClear={() => setCompared([])} />
        <CompareTray selected={[]} />
      </Section>

      <Section title="PetCard + MatchDetails">
        <div className="playground-grid">
          <PetCard {...pets[0]} description={null} compared={false}>
            <MatchDetails
              score={100}
              matches={['Akceptuje dzieci w domu', 'Wielkość: duży', 'Aktywność: średnia, jak u Ciebie']}
              warnings={['Duży pies w mieszkaniu – zaplanuj codzienne, długie spacery']}
            />
          </PetCard>
          <PetCard {...pets[1]} description={null} compared={false}>
            <MatchDetails
              score={38}
              matches={['Akceptuje dzieci w domu', 'Wielkość: średni']}
              warnings={['Aktywność: wysoka, nieco inna niż Twoja', 'Brak danych o kontakcie z innymi zwierzętami']}
            />
          </PetCard>
        </div>
      </Section>

      <Section title="SummaryCard">
        <div className="playground-grid">
          <SummaryCard
            tag="W trakcie badań"
            tagTone="alert"
            title="Informacje o zwierzęciu"
            description="Maks przechodzi badania. Rozpoczęcie adopcji będzie możliwe po ich zakończeniu."
            rows={[['Wiek', '5 lat'], ['Wielkość', 'Duży'], ['Dzieci w domu', 'Nie'], ['Inne zwierzęta', 'nie ustalono']]}
            actions={
              <>
                <Button disabled full>Adopcja obecnie niedostępna</Button>
                <Button variant="secondary" full>Wróć do katalogu</Button>
              </>
            }
          >
            <Notice tone="warning">Ten podopieczny czeka na zakończenie badań.</Notice>
          </SummaryCard>
          <SummaryCard
            tag="Pilna"
            tagTone="peach"
            title="Postęp zbiórki"
            description="Twój wybór może pomóc w osiągnięciu celu."
            rows={[['Cel', '20 000 zł'], ['Dotychczas zebrano', '12 450 zł']]}
            actions={<Button variant="peach" full>Wesprzyj zbiórkę</Button>}
            note="Nie jest pobierana żadna rzeczywista płatność."
          >
            <FundraiserProgress collected={12450} goal={20000} />
          </SummaryCard>
        </div>
      </Section>

      <Section title="FormCard + ChoiceGroup + AnimalBox">
        <FormCard
          tag="Tryb demonstracyjny"
          tagTone="peach"
          title="Wsparcie: Leczenie Reksa"
          subtitle="Ta interakcja nie wykorzystuje prawdziwych pieniędzy i nie łączy się z systemem płatniczym."
          footer={
            <>
              <Button variant="secondary">Wróć do zbiórki</Button>
              <Button>Potwierdź symulację</Button>
            </>
          }
        >
          <AnimalBox image="/animals/reks.png" name="Reks" note="Spacer dotyczy zwierzęcia z zaakceptowanego wniosku." />
          <ChoiceGroup
            label="Wybierz kwotę"
            variant="soft"
            value={payAmount}
            onChange={setPayAmount}
            options={amounts.map((value) => ({ value, label: value }))}
          />
          <ChoiceGroup
            label="Dzień"
            required
            hint="Najbliższe dni. W poniedziałki schronisko jest nieczynne."
            columns={7}
            value={walkDay}
            onChange={setWalkDay}
            options={walkDays}
          />
        </FormCard>
      </Section>

      <Section title="TestPanel">
        <TestPanel
          title="Symulacja decyzji schroniska"
          actions={
            <>
              <Button small>Zaakceptuj wniosek</Button>
              <Button small variant="secondary">Odrzuć wniosek</Button>
              <Button small variant="secondary" disabled>Przywróć: w trakcie rozpatrywania</Button>
            </>
          }
        >
          <p>
            Panel dla moderatora testu. Obecny status: <strong>W trakcie rozpatrywania</strong>.
          </p>
        </TestPanel>
      </Section>

      <Section title="NotificationItem">
        <div className="playground-stack">
          <NotificationItem icon="✓" category="Status wniosku" date="22 listopada 2026 16:53" title="Wniosek zaakceptowany" unread>
            Schronisko zaakceptowało wniosek ADP-DEMO-001 (Reks). Zarezerwuj teraz spacer zapoznawczy.
          </NotificationItem>
          <NotificationItem icon="♡" category="Wpłaty" categoryTone="gray" date="22 listopada 2026 16:18" title="Wpłata zapisana (demonstracja)">
            Testowa wpłata 100 zł na cel „Leczenie Reksa”. Nie pobrano prawdziwych pieniędzy.
          </NotificationItem>
        </div>
      </Section>
    </>
  )
}
