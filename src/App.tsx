import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { ContactModalProvider } from './components/ContactModal'
import './App.css'

const SolutionsPage  = lazy(() => import('./pages/SolutionsPage'))
const ProductsPage   = lazy(() => import('./pages/ProductsPage'))
const CustomersPage  = lazy(() => import('./pages/CustomersPage'))
// const InternshipPage = lazy(() => import('./pages/InternshipPage'))

function FadeIn({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/"            element={<FadeIn><Home /></FadeIn>} />
        <Route path="/solutions"   element={<FadeIn><SolutionsPage /></FadeIn>} />
        <Route path="/products"    element={<FadeIn><ProductsPage /></FadeIn>} />
        <Route path="/customers"   element={<FadeIn><CustomersPage /></FadeIn>} />
        {/* <Route path="/internship"  element={<FadeIn><InternshipPage /></FadeIn>} /> */}
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ContactModalProvider>
        <div className="app">
          <Navbar />
          <Suspense fallback={null}>
            <AnimatedRoutes />
          </Suspense>
          <Footer />
        </div>
      </ContactModalProvider>
    </BrowserRouter>
  )
}

export default App
