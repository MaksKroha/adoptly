import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { Button, Header, Footer, Modal } from './components'
import { useStore } from './store.jsx'
import Home from './pages/Home'
import Animals from './pages/Animals'
import AnimalProfile from './pages/AnimalProfile'
import Compare from './pages/Compare'
import Matching from './pages/Matching'
import MatchResults from './pages/MatchResults'
import Fundraisers from './pages/Fundraisers'
import Fundraiser from './pages/Fundraiser'
import Payment from './pages/Payment'
import Survey from './pages/Survey'
import Account from './pages/Account'
import Notifications from './pages/Notifications'
import Walks from './pages/Walks'
import NotFound from './pages/NotFound'
import Playground from './pages/Playground'

export default function App() {
  const { notifications, reset } = useStore()
  const [confirmReset, setConfirmReset] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {window.scrollTo(0, 0)}, [pathname])

  const resetDemo = () => {
    reset()
    setConfirmReset(false)
    navigate('/')
  }

  return (
    <>
      <Header unread={notifications.filter((n) => !n.read).length} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/zwierzeta" element={<Animals />} />
          <Route path="/zwierzeta/:id" element={<AnimalProfile />} />
          <Route path="/porownanie" element={<Compare />} />
          <Route path="/dopasowanie" element={<Matching />} />
          <Route path="/dopasowanie/wyniki" element={<MatchResults />} />
          <Route path="/zbiorki" element={<Fundraisers />} />
          <Route path="/zbiorki/:id" element={<Fundraiser />} />
          <Route path="/zbiorki/:id/wplata" element={<Payment />} />
          <Route path="/ankieta/:id" element={<Survey />} />
          <Route path="/moje-konto" element={<Account />} />
          <Route path="/powiadomienia" element={<Notifications />} />
          <Route path="/spacery" element={<Walks />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer onReset={() => setConfirmReset(true)} />
      {confirmReset && (
        <Modal
          title="Zresetować stan prototypu?"
          onClose={() => setConfirmReset(false)}
          actions={
            <>
              <Button onClick={resetDemo}>Tak, wyczyść</Button>
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>
                Anuluj
              </Button>
            </>
          }
        >
          <p>
            Usunięte zostaną demonstracyjne wpłaty, wniosek, rezerwacja spaceru, powiadomienia i odpowiedzi z
            dopasowania. Dzięki temu następny uczestnik testu zacznie od początku.
          </p>
        </Modal>
      )}
    </>
  )
}
