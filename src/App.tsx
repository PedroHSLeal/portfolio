import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Divider } from './components/Terminal'
import { Repos } from './components/Repos'
import { Timeline } from './components/Timeline'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-term-bg font-mono text-term-fg antialiased">
      <Nav />
      <main>
        <Hero />
        <Divider />
        <Repos />
        <Divider />
        <Timeline />
        <Divider />
        <Skills />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
