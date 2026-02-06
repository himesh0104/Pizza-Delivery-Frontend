import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import './Header.css'

function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()
  const { itemCount } = useCart()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🍕</span>
            <span className="logo-text">PizzaHut</span>
          </Link>
          <nav className="nav">
            <Link
              to="/"
              className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            >
              Menu
            </Link>
            {isAuthenticated && (
              <Link
                to="/dashboard"
                className={location.pathname === '/dashboard' ? 'nav-link active' : 'nav-link'}
              >
                Dashboard
              </Link>
            )}
          </nav>
          <div className="header-actions">
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="cart-btn">
                  <span className="cart-icon">🛒</span>
                  {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
                </Link>
                <div className="user-menu">
                  <span className="user-name">{user?.name}</span>
                  <button className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary btn-small">
                  Login
                </Link>
                <Link to="/register" className="btn btn-secondary btn-small">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
