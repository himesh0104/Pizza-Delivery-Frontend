import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatINR, formatINRWithDecimals } from '../utils/currency'
import './PizzaCustomization.css'

function PizzaCustomization() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token, isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  
  const [pizza, setPizza] = useState(null)
  const [toppings, setToppings] = useState([])
  const [selectedSize, setSelectedSize] = useState('medium')
  const [selectedCrust, setSelectedCrust] = useState('thin')
  const [selectedToppings, setSelectedToppings] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [totalPrice, setTotalPrice] = useState(0)
  const [loading, setLoading] = useState(true)
  const [addingToCart, setAddingToCart] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        // Fetch pizza
        const pizzaData = await api.getPizza(id)
        if (pizzaData) {
          setPizza(pizzaData)
          setSelectedCrust(pizzaData.crustTypes?.[0] || 'thin')
        } else {
          navigate('/')
          return
        }
        
        // Fetch toppings
        const toppingRes = await api.getToppings({ available: 'true' })
        setToppings(Array.isArray(toppingRes.data) ? toppingRes.data : [])
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id, navigate])

  useEffect(() => {
    if (pizza) calculatePrice()
  }, [pizza, selectedSize, selectedCrust, selectedToppings, quantity])

  function calculatePrice() {
    if (!pizza) return
    const sizePrice = pizza.sizes?.[selectedSize]?.price ?? pizza.basePrice
    const toppingsPrice = selectedToppings.reduce((sum, toppingId) => {
      const t = toppings.find((x) => x._id === toppingId)
      return sum + (t?.price || 0)
    }, 0)
    setTotalPrice((sizePrice + toppingsPrice) * quantity)
  }

  const toggleTopping = (toppingId) => {
    setSelectedToppings((prev) =>
      prev.includes(toppingId)
        ? prev.filter((x) => x !== toppingId)
        : [...prev, toppingId]
    )
  }

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    setAddingToCart(true)
    try {
      const result = await addToCart(
        pizza._id,
        selectedSize,
        selectedCrust,
        selectedToppings,
        quantity
      )
      
      if (result.success) {
        setSuccessMessage(`Added ${pizza.name} to cart!`)
        setTimeout(() => {
          setSuccessMessage('')
        }, 3000)
        // Reset customization
        setSelectedSize('medium')
        setSelectedCrust(pizza.crustTypes?.[0] || 'thin')
        setSelectedToppings([])
        setQuantity(1)
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
    } finally {
      setAddingToCart(false)
    }
  }

  if (loading || !pizza) {
    return <div className="loading">Loading pizza details...</div>
  }

  const groupedToppings = toppings.reduce((acc, t) => {
    if (!acc[t.category]) acc[t.category] = []
    acc[t.category].push(t)
    return acc
  }, {})

  return (
    <div className="customization-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Menu
        </button>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        <div className="customization-content">
          <div className="pizza-image-section">
            <img
              src={imgError ? 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' : (pizza.imageUrl || 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400')}
              alt={pizza.name}
              className="pizza-large-image"
              onError={() => setImgError(true)}
            />
            <h1 className="pizza-title">{pizza.name}</h1>
            <p className="pizza-description">{pizza.description}</p>
          </div>

          <div className="customization-options">
            <div className="option-section">
              <h3>Choose Size</h3>
              <div className="size-options">
                {pizza.sizes &&
                  Object.entries(pizza.sizes).map(([size, data]) => (
                    <button
                      key={size}
                      className={`size-option ${selectedSize === size ? 'active' : ''} ${!data.available ? 'disabled' : ''}`}
                      onClick={() => data.available && setSelectedSize(size)}
                      disabled={!data.available}
                    >
                      <span className="size-label">
                        {size.charAt(0).toUpperCase() + size.slice(1)}
                      </span>
                      <span className="size-price">
                        {formatINR(data.price || 0)}
                      </span>
                    </button>
                  ))}
              </div>
            </div>

            <div className="option-section">
              <h3>Choose Crust</h3>
              <div className="crust-options">
                {(pizza.crustTypes || ['thin']).map((crust) => (
                  <button
                    key={crust}
                    className={`crust-option ${selectedCrust === crust ? 'active' : ''}`}
                    onClick={() => setSelectedCrust(crust)}
                  >
                    {crust.charAt(0).toUpperCase() + crust.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-section">
              <h3>Add Toppings</h3>
              {Object.entries(groupedToppings).map(([category, categoryToppings]) => (
                <div key={category} className="topping-category">
                  <h4 className="topping-category-title">
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </h4>
                  <div className="toppings-grid">
                    {categoryToppings.map((topping) => (
                      <button
                        key={topping._id}
                        className={`topping-option ${selectedToppings.includes(topping._id) ? 'active' : ''}`}
                        onClick={() => toggleTopping(topping._id)}
                      >
                        <span className="topping-name">{topping.name}</span>
                        <span className="topping-price">
                          +{formatINR(topping.price || 0)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="option-section">
              <h3>Quantity</h3>
              <div className="quantity-selector">
                <button
                  className="quantity-btn"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  −
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="price-summary">
              <div className="price-row">
                <span>Base Price ({selectedSize}):</span>
                <span>
                  {formatINR(pizza.sizes?.[selectedSize]?.price ?? pizza.basePrice ?? 0)}
                </span>
              </div>
              {selectedToppings.length > 0 && (
                <div className="price-row">
                  <span>Toppings ({selectedToppings.length}):</span>
                  <span>
                    +{formatINR(selectedToppings.reduce((sum, tid) => {
                      const t = toppings.find((x) => x._id === tid)
                      return sum + (t?.price || 0)
                    }, 0))}
                  </span>
                </div>
              )}
              <div className="price-row">
                <span>Quantity:</span>
                <span>{quantity}</span>
              </div>
              <div className="price-row total">
                <span>Total:</span>
                <span>{formatINRWithDecimals(totalPrice)}</span>
              </div>
            </div>

            {!isAuthenticated && (
              <p className="login-reminder">Please log in to add items to cart</p>
            )}

            <button
              className="btn btn-primary btn-large add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={addingToCart || !isAuthenticated}
            >
              {addingToCart ? 'Adding...' : `Add to Cart - ${formatINRWithDecimals(totalPrice)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PizzaCustomization
