/**
 * API client for PizzaHub backend.
 * Full integration with all endpoints
 */

const getBaseUrl = () => {
  const url = import.meta.env.VITE_API_URL
  if (url) return url.replace(/\/$/, '')
  return 'http://localhost:5000'
}

const getHeaders = (token = null) => {
  const headers = {
    'Content-Type': 'application/json'
  }
  // Fallback to localStorage if no token is passed
  const fallbackToken = token || localStorage.getItem('authToken')
  if (fallbackToken) {
    headers.Authorization = `Bearer ${fallbackToken}`
  }
  return headers
}

const parseJsonSafely = async (res) => {
  try {
    return await res.json()
  } catch {
    return {}
  }
}

export const api = {
  // ===== AUTH ENDPOINTS =====
  async register(name, email, password, phone) {
    const res = await fetch(`${getBaseUrl()}/api/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password, phone })
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Registration failed')
    return json
  },

  async login(email, password) {
    const res = await fetch(`${getBaseUrl()}/api/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Login failed')
    return json
  },

  async getMe(token) {
    const res = await fetch(`${getBaseUrl()}/api/auth/me`, {
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error('Failed to fetch user')
    return json
  },

  async logout() {
    return { success: true, message: 'Logged out successfully' }
  },

  // ===== PIZZA ENDPOINTS =====
  async getPizzas(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${getBaseUrl()}/api/pizzas${q ? `?${q}` : ''}`)
    const json = await res.json()
    if (!res.ok) throw new Error('Failed to fetch pizzas')
    return { ...json, data: (json.data || []).map(normalizePizza) }
  },

  async getPizza(id) {
    const res = await fetch(`${getBaseUrl()}/api/pizzas/${id}`)
    if (!res.ok) return null
    const json = await res.json()
    return json.data ? normalizePizza(json.data) : null
  },

  async createPizza(pizzaData, token) {
    const res = await fetch(`${getBaseUrl()}/api/pizzas`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(pizzaData)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to create pizza')
    return json
  },

  async updatePizza(id, pizzaData, token) {
    const res = await fetch(`${getBaseUrl()}/api/pizzas/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(pizzaData)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to update pizza')
    return json
  },

  async deletePizza(id, token) {
    const res = await fetch(`${getBaseUrl()}/api/pizzas/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to delete pizza')
    return json
  },

  // ===== TOPPING ENDPOINTS =====
  async getToppings(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${getBaseUrl()}/api/toppings${q ? `?${q}` : ''}`)
    const json = await res.json()
    if (!res.ok) throw new Error('Failed to fetch toppings')
    return json
  },

  async getTopping(id) {
    const res = await fetch(`${getBaseUrl()}/api/toppings/${id}`)
    if (!res.ok) return null
    const json = await res.json()
    return json.data || null
  },

  async createTopping(toppingData, token) {
    const res = await fetch(`${getBaseUrl()}/api/toppings`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(toppingData)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to create topping')
    return json
  },

  async deleteTopping(id, token) {
    const res = await fetch(`${getBaseUrl()}/api/toppings/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to delete topping')
    return json
  },

  // ===== CART ENDPOINTS =====
  async getCart(token) {
    const res = await fetch(`${getBaseUrl()}/api/cart`, {
      headers: getHeaders(token)
    })
    const json = await parseJsonSafely(res)
    if (!res.ok) throw new Error(json.message || 'Failed to fetch cart')
    return json
  },

  async addToCart(cartItem, token) {
    const res = await fetch(`${getBaseUrl()}/api/cart/add`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(cartItem)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to add to cart')
    return json
  },

  async updateCartItem(itemId, updates, token) {
    const res = await fetch(`${getBaseUrl()}/api/cart/update/${itemId}`, {
      method: 'PATCH',
      headers: getHeaders(token),
      body: JSON.stringify(updates)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to update cart item')
    return json
  },

  async removeCartItem(itemId, token) {
    const res = await fetch(`${getBaseUrl()}/api/cart/remove/${itemId}`, {
      method: 'DELETE',
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to remove cart item')
    return json
  },

  async clearCart(token) {
    const res = await fetch(`${getBaseUrl()}/api/cart`, {
      method: 'DELETE',
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to clear cart')
    return json
  },

  // ===== ORDER ENDPOINTS =====
  async createOrder(orderData, token) {
    const res = await fetch(`${getBaseUrl()}/api/orders`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(orderData)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to create order')
    return json
  },

  async getOrders(params = {}, token) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${getBaseUrl()}/api/orders${q ? `?${q}` : ''}`, {
      headers: getHeaders(token)
    })
    const json = await parseJsonSafely(res)
    if (!res.ok) throw new Error(json.message || 'Failed to fetch orders')
    return json
  },

  async getOrder(id, token) {
    const res = await fetch(`${getBaseUrl()}/api/orders/${id}`, {
      headers: getHeaders(token)
    })
    if (!res.ok) return null
    const json = await res.json()
    return json.data || null
  },

  async cancelOrder(id, token) {
    const res = await fetch(`${getBaseUrl()}/api/orders/${id}/cancel`, {
      method: 'PUT',
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to cancel order')
    return json
  },

  // ===== PAYMENT ENDPOINTS =====
  async initiatePayment(paymentData, token) {
    const res = await fetch(`${getBaseUrl()}/api/payment/initialize`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(paymentData)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to initiate payment')
    return json
  },

  async verifyPayment(paymentData, token) {
    const res = await fetch(`${getBaseUrl()}/api/payment/verify`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(paymentData)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to verify payment')
    return json
  },

  async getMenu(params = {}) {
    const q = new URLSearchParams(params).toString()
    const res = await fetch(`${getBaseUrl()}/api/features/menu${q ? `?${q}` : ''}`)
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to fetch menu')
    return json
  },

  async getWishlist(token) {
    const res = await fetch(`${getBaseUrl()}/api/features/wishlist`, {
      headers: getHeaders(token)
    })
    const json = await parseJsonSafely(res)
    if (!res.ok) throw new Error(json.message || 'Failed to fetch wishlist')
    return json
  },

  async addWishlist(menuItemId, token) {
    const res = await fetch(`${getBaseUrl()}/api/features/wishlist`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify({ menuItemId })
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to add wishlist')
    return json
  },

  async removeWishlist(menuItemId, token) {
    const res = await fetch(`${getBaseUrl()}/api/features/wishlist/${menuItemId}`, {
      method: 'DELETE',
      headers: getHeaders(token)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to remove wishlist')
    return json
  },

  async addReview(payload, token) {
    const res = await fetch(`${getBaseUrl()}/api/features/reviews`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(payload)
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to add review')
    return json
  },

  async getReviews(menuItemId) {
    const res = await fetch(`${getBaseUrl()}/api/features/reviews/${menuItemId}`)
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Failed to fetch reviews')
    return json
  },

  async validateCoupon(code, amount) {
    const res = await fetch(`${getBaseUrl()}/api/features/coupon/validate`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ code, amount })
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.message || 'Invalid coupon')
    return json
  }
}

function normalizePizza(p) {
  if (!p) return p
  return {
    ...p,
    id: p._id || p.id
  }
}
