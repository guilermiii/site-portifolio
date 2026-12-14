import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import PipelineViewer from './components/PipelineViewer';
import InteractiveTerminal from './components/InteractiveTerminal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-brand-bg text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-1">
          <Hero />
          <Projects />
          <Experience />
          <Skills />
          <Certifications />
          <PipelineViewer />
          <InteractiveTerminal />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
