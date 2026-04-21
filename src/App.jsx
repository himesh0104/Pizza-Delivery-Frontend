import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GrainOverlay from './components/GrainOverlay'
import CartDrawer from './components/CartDrawer'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import OrderHistoryPage from './pages/OrderHistoryPage'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { useCart } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = useCallback(async (item) => {
    await addToCart(item.id, undefined, undefined, [], 1)
    setCartOpen(true)
  }, [addToCart])

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <GrainOverlay />
      <Routes>
        {/* Auth pages — standalone layout (no navbar/footer) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/orders" element={<OrderHistoryPage />} />

        {/* Main site — with navbar + footer */}
        <Route
          path="*"
          element={
            <>
              <Navbar onCartOpen={() => setCartOpen(true)} />
              <main className="relative">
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
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  )
}
