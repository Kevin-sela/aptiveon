import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import './App.css'

const SolutionsPage  = lazy(() => import('./pages/SolutionsPage'))
const ProductsPage   = lazy(() => import('./pages/ProductsPage'))
const CustomersPage  = lazy(() => import('./pages/CustomersPage'))
const InternshipPage = lazy(() => import('./pages/InternshipPage'))

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Suspense fallback={<div style={{ height: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/internship" element={<InternshipPage />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
