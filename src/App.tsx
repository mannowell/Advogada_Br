import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import EligibilityQuiz from './components/EligibilityQuiz'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <EligibilityQuiz />
        <Testimonials />
        <FAQ />
        <Booking />
      </main>
      <Footer />
    </div>
  )
}
