import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Repos } from './components/Repos'
import { Timeline } from './components/Timeline'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <Nav />
      <main>
        <Hero />
        <Repos />
        <Timeline />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
