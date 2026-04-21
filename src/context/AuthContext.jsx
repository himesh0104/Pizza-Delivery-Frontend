import React, { createContext, useState, useEffect, useCallback } from 'react'
import { api } from '../api/client'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load auth from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('authToken')
    const savedUser = localStorage.getItem('authUser')

    const bootstrapAuth = async () => {
      if (!savedToken || !savedUser) {
        setLoading(false)
        return
      }

      try {
        const parsedUser = JSON.parse(savedUser)
        const res = await api.getMe(savedToken)
        const validatedUser = res?.data || parsedUser
        setToken(savedToken)
        setUser(validatedUser)
        localStorage.setItem('authUser', JSON.stringify(validatedUser))
      } catch {
        setToken(null)
        setUser(null)
        localStorage.removeItem('authToken')
        localStorage.removeItem('authUser')
      } finally {
        setLoading(false)
      }
    }

    bootstrapAuth()
  }, [])

  const register = useCallback(async (name, email, password, phone) => {
    try {
      setError(null)
      const res = await api.register(name, email, password, phone)
      const { user: userData, token: authToken } = res.data
      
      setUser(userData)
      setToken(authToken)
      localStorage.setItem('authToken', authToken)
      localStorage.setItem('authUser', JSON.stringify(userData))
      
      return { success: true }
    } catch (err) {
      const errorMsg = err.message || 'Registration failed'
      setError(errorMsg)
      return { success: false, error: errorMsg }
    }
  }, [])

  const login = useCallback(async (email, password) => {
    try {
      setError(null)
      const res = await api.login(email, password)
      const { user: userData, token: authToken } = res.data
      
      setUser(userData)
      setToken(authToken)
      localStorage.setItem('authToken', authToken)
      localStorage.setItem('authUser', JSON.stringify(userData))
      
      return { success: true }
    } catch (err) {
      const errorMsg = err.message || 'Login failed'
      setError(errorMsg)
      return { success: false, error: errorMsg }
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.logout()
      setUser(null)
      setToken(null)
      localStorage.removeItem('authToken')
      localStorage.removeItem('authUser')
      setError(null)
    } catch (err) {
      console.error('Logout error:', err)
    }
  }, [])

  const isAuthenticated = !!token && !!user
  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        register,
        login,
        logout,
        isAuthenticated,
        isAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
