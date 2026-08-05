import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import EligibilityQuiz from './components/EligibilityQuiz'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Booking from './components/Booking'
import Admin from './components/Admin'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Router>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/triagem" element={<EligibilityQuiz />} />
            <Route path="/depoimentos" element={<Testimonials />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contato" element={<Booking />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Hero />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  )
}
