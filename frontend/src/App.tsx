import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-naruto-black text-black dark:text-white transition-colors duration-300 selection:bg-naruto-green dark:selection:bg-naruto-orange selection:text-white">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="py-8 text-center text-gray-500 dark:text-gray-600 text-sm border-t border-gray-100 dark:border-gray-900">
        <p>© 2025 Srihari Seenivasan. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
