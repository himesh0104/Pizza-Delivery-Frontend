import React, { createContext, useState, useEffect, useCallback } from 'react'
import { api } from '../api/client'
import { useAuth } from './AuthContext'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const { token, isAuthenticated } = useAuth()
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch cart on mount and when authentication changes
  useEffect(() => {
    if (token && isAuthenticated) {
      fetchCart()
    }
  }, [token, isAuthenticated])

  const fetchCart = useCallback(async () => {
    if (!token) return
    try {
      setLoading(true)
      setError(null)
      const res = await api.getCart(token)
      setCart(res.data)
    } catch (err) {
      const blockedByCors = err instanceof TypeError && err.message === 'Failed to fetch'
      const isUnauthorized = /401|unauthorized|invalid.*token|expired.*token/i.test(String(err?.message || ''))
      if (isUnauthorized) {
        setCart(null)
        setError('Please login to view your cart')
      } else {
        setError(blockedByCors ? 'Cannot reach backend. Check CORS/server status.' : err.message)
        console.error('Error fetching cart:', err)
      }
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

  const itemCount = (cart?.items || []).reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  )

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
    return {
      cart: null,
      loading: false,
      error: null,
      addToCart: async () => ({ success: false, error: 'Cart unavailable' }),
      updateCartItem: async () => ({ success: false, error: 'Cart unavailable' }),
      removeCartItem: async () => ({ success: false, error: 'Cart unavailable' }),
      clearCart: async () => ({ success: false, error: 'Cart unavailable' }),
      calculateTotal: () => 0,
      itemCount: 0,
      refetchCart: async () => {}
    }
  }
  return context
}
