import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PizzaCard from '../components/PizzaCard'
import { api } from '../api/client'
import './LandingPage.css'

function LandingPage() {
  const [pizzas, setPizzas] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await api.getPizzas({ available: 'true' })
        setPizzas(res.data || [])
      } catch (err) {
        setError(err.message)
        console.error('Error fetching pizzas:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPizzas()
  }, [])

  const filteredPizzas =
    filter === 'all'
      ? pizzas
      : pizzas.filter((p) => p.category === filter)

  if (loading) {
    return <div className="loading">Loading delicious pizzas...</div>
  }

  return (
    <div className="landing-page" id="menu">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">PizzaHut — Order Your Perfect Pizza</h1>
            <p className="hero-subtitle">
              Customize with fresh ingredients. All prices in INR. Fast delivery across India.
            </p>
            <Link to="/#menu" className="btn btn-primary btn-large">
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* Error */}
      {error && (
        <div className="container">
          <div className="error">Error loading menu: {error}</div>
        </div>
      )}

      {/* Filters */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Pizzas
            </button>
            <button
              className={`filter-btn ${filter === 'vegetarian' ? 'active' : ''}`}
              onClick={() => setFilter('vegetarian')}
            >
              Vegetarian
            </button>
            <button
              className={`filter-btn ${filter === 'non-vegetarian' ? 'active' : ''}`}
              onClick={() => setFilter('non-vegetarian')}
            >
              Non-Vegetarian
            </button>
            <button
              className={`filter-btn ${filter === 'premium' ? 'active' : ''}`}
              onClick={() => setFilter('premium')}
            >
              Premium
            </button>
          </div>
        </div>
      </section>

      {/* Pizza Grid */}
      <section className="pizzas-section">
        <div className="container">
          <h2 className="section-title">Our Menu</h2>

          {filteredPizzas.length === 0 ? (
            <div className="no-results">
              <p>No pizzas found in this category.</p>
            </div>
          ) : (
            <div className="pizzas-grid">
              {filteredPizzas.map((pizza) => (
                <PizzaCard key={pizza._id} pizza={pizza} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default LandingPage
