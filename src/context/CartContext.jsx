import React, { createContext, useState, useEffect, useCallback } from 'react'
import { api } from '../api/client'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const token = localStorage.getItem('authToken')

  // Fetch cart on mount and when token changes
  useEffect(() => {
    if (token) {
      fetchCart()
    }
  }, [token])

  const fetchCart = useCallback(async () => {
    if (!token) return
    try {
      setLoading(true)
      setError(null)
      const res = await api.getCart(token)
      setCart(res.data)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching cart:', err)
    } finally {
      setLoading(false)
    }
  }, [token])

  const addToCart = useCallback(
    async (pizzaId, size, crust, toppings = [], quantity = 1) => {
      if (!token) {
        setError('Please login to add items to cart')
        return { success: false, error: 'Not authenticated' }
      }

      try {
        setError(null)
        const res = await api.addToCart(
          { pizzaId, size, crust, toppings, quantity },
          token
        )
        setCart(res.data)
        return { success: true }
      } catch (err) {
        setError(err.message)
        return { success: false, error: err.message }
      }
    },
    [token]
  )

  const updateCartItem = useCallback(
    async (itemId, quantity) => {
      if (!token) return { success: false }

      try {
        setError(null)
        const res = await api.updateCartItem(itemId, { quantity }, token)
        setCart(res.data)
        return { success: true }
      } catch (err) {
        setError(err.message)
        return { success: false, error: err.message }
      }
    },
    [token]
  )

  const removeCartItem = useCallback(
    async (itemId) => {
      if (!token) return { success: false }

      try {
        setError(null)
        const res = await api.removeCartItem(itemId, token)
        setCart(res.data)
        return { success: true }
      } catch (err) {
        setError(err.message)
        return { success: false, error: err.message }
      }
    },
    [token]
  )

  const clearCart = useCallback(async () => {
    if (!token) return { success: false }

    try {
      setError(null)
      const res = await api.clearCart(token)
      setCart(res.data)
      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    }
  }, [token])

  const calculateTotal = useCallback(() => {
    if (!cart || !cart.items) return 0
    return cart.items.reduce((total, item) => {
      return total + item.price * item.quantity
    }, 0)
  }, [cart])

  const itemCount = cart?.items?.length || 0

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        updateCartItem,
        removeCartItem,
        clearCart,
        calculateTotal,
        itemCount,
        refetchCart: fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
