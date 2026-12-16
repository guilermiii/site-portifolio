import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ArticlesPage from './pages/ArticlesPage';
import ProjectArticlePage from './pages/ProjectArticlePage';
import { useTheme } from './hooks/useTheme';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-editorial-canvas text-editorial-ink flex flex-col font-sans transition-colors duration-200">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/artigos" element={<ArticlesPage />} />
              <Route path="/projetos/:slug" element={<ProjectArticlePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
