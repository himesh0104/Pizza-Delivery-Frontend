import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GrainOverlay from './components/GrainOverlay'
import CartDrawer from './components/CartDrawer'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false)

  const handleAddToCart = useCallback((item) => {
    // For now, open the cart drawer when an item is added
    // In a full integration, this would call the cart context's addToCart
    setCartOpen(true)
  }, [])

  return (
    <Router>
      <GrainOverlay />
      <Routes>
        {/* Auth pages — standalone layout (no navbar/footer) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main site — with navbar + footer */}
        <Route
          path="*"
          element={
            <>
              <Navbar onCartOpen={() => setCartOpen(true)} />
              <main>
                <HomePage onAddToCart={handleAddToCart} />
              </main>
              <Footer />
            </>
          }
        />
      </Routes>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </Router>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  )
}
