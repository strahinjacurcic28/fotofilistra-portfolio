import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { PageShell } from './components/layout/PageShell'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { PortfolioPage } from './pages/PortfolioPage'
import { IndividualGalleryPage } from './pages/IndividualGalleryPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PageShell>
              <HomePage />
            </PageShell>
          }
        />
        <Route
          path="/o-nama"
          element={
            <PageShell>
              <AboutPage />
            </PageShell>
          }
        />
        <Route
          path="/portfolio"
          element={
            <PageShell>
              <PortfolioPage />
            </PageShell>
          }
        />
        <Route
          path="/portfolio/vila-aurelija"
          element={
            <PageShell>
              <IndividualGalleryPage />
            </PageShell>
          }
        />
        <Route
          path="*"
          element={
            <PageShell>
              <NotFoundPage />
            </PageShell>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
