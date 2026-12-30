import { BrowserRouter, Routes, Route } from 'react-router'
import MainLayout from './components/MainLayout'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import CV from './pages/CV'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* Pages avec Navbar + Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Page CV : layout dédié, pas de Navbar/Footer du site */}
        <Route path="/cv" element={<CV />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App