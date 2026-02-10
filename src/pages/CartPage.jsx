import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatINRWithDecimals } from '../utils/currency'
import './CartPage.css'

function CartPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { cart, removeCartItem, updateCartItem, calculateTotal } = useCart()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  if (!cart || !cart.items) {
    return <div className="loading">Loading cart...</div>
  }

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      await removeCartItem(itemId)
    } else {
      await updateCartItem(itemId, newQuantity)
    }
  }

  const handleRemoveItem = async (itemId) => {
    await removeCartItem(itemId)
  }

  const total = calculateTotal()

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Your Cart</h1>

        {cart.items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.items.map((item) => (
                <div key={item._id} className="cart-item">
                  <div className="item-details">
                    <div>
                      <h3>{item.pizzaId?.name || 'Pizza'}</h3>
                      <p className="item-specs">
                        Size: <strong>{item.size}</strong> | 
                        Crust: <strong>{item.crust}</strong>
                      </p>
                      {item.toppings && item.toppings.length > 0 && (
                        <p className="item-toppings">
                          Toppings: {item.toppings.length}
                        </p>
                      )}
                    </div>
                    <span className="item-price">{formatINRWithDecimals(item.price)}</span>
                  </div>

                  <div className="item-actions">
                    <div className="quantity-control">
                      <button
                        onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                        className="qty-btn"
                      >
                        −
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                        className="qty-btn"
                      >
                        +
                      </button>
                    </div>
                    <span className="item-total">
                      {formatINRWithDecimals(item.price * item.quantity)}
                    </span>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveItem(item._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>{formatINRWithDecimals(total)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee:</span>
                <span>{formatINRWithDecimals(0)}</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>{formatINRWithDecimals(total)}</span>
              </div>

              <button
                className="btn btn-primary btn-large checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => navigate('/')}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CartPage
