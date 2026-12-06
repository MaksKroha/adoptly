import { Routes, Route } from 'react-router-dom'
import { Header, Footer } from './components'
import Home from './pages/Home'
import Animals from './pages/Animals'
import AnimalProfile from './pages/AnimalProfile'
import Compare from './pages/Compare'
import Matching from './pages/Matching'
import Fundraisers from './pages/Fundraisers'
import Payment from './pages/Payment'
import Survey from './pages/Survey'
import Account from './pages/Account'
import Notifications from './pages/Notifications'
import Walks from './pages/Walks'
import NotFound from './pages/NotFound'
import Playground from './pages/Playground'

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/zwierzeta" element={<Animals />} />
          <Route path="/zwierzeta/:id" element={<AnimalProfile />} />
          <Route path="/porownanie" element={<Compare />} />
          <Route path="/dopasowanie" element={<Matching />} />
          <Route path="/zbiorki" element={<Fundraisers />} />
          <Route path="/zbiorki/:id/wplata" element={<Payment />} />
          <Route path="/ankieta/:id" element={<Survey />} />
          <Route path="/moje-konto" element={<Account />} />
          <Route path="/powiadomienia" element={<Notifications />} />
          <Route path="/spacery" element={<Walks />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
