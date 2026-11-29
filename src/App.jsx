import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Animals from './pages/Animals.jsx'
import AnimalProfile from './pages/AnimalProfile.jsx'
import Compare from './pages/Compare.jsx'
import Matching from './pages/Matching.jsx'
import Fundraisers from './pages/Fundraisers.jsx'
import Payment from './pages/Payment.jsx'
import Survey from './pages/Survey.jsx'
import Account from './pages/Account.jsx'
import Notifications from './pages/Notifications.jsx'
import Walks from './pages/Walks.jsx'
import NotFound from './pages/NotFound.jsx'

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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
