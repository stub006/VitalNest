import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Login from './pages/Login'

function Home() {
  return (
    <>
      <Hero />

      <section className="px-8 py-12">
        <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">
          Our Care Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            title="Daily Wellness Check-ins"
            description="Stay updated on your loved one's daily wellness and routine."
          />

          <Card
            title="Medicine Reminders"
            description="Help your loved ones stay on track with their daily medicine reminders."
          />
        </div>
      </section>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App