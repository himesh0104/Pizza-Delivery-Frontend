import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../api/client'
import { formatINRWithDecimals } from '../utils/currency'
import './UserDashboard.css'

function UserDashboard() {
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()
  const token = localStorage.getItem('authToken')
  
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    const fetchOrders = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await api.getOrders({}, token)
        setOrders(res.data || [])
      } catch (err) {
        setError(err.message)
        console.error('Error fetching orders:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [isAuthenticated, token, navigate])

  const getStatusColor = (status) => {
    const map = {
      pending: '#f39c12',
      preparing: '#3498db',
      'out-for-delivery': '#9b59b6',
      delivered: '#27ae60',
      cancelled: '#e74c3c'
    }
    return map[status] || '#95a5a6'
  }

  const getStatusLabel = (status) =>
    status
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')

  if (!isAuthenticated) {
    return <div className="loading">Redirecting to login...</div>
  }

  if (loading) {
    return <div className="loading">Loading dashboard...</div>
  }

  const totalSpent = orders.reduce((sum, o) => sum + o.totalAmount, 0)
  const pendingOrders = orders.filter((o) =>
    ['pending', 'preparing', 'out-for-delivery'].includes(o.status)
  ).length
  const deliveredOrders = orders.filter((o) => o.status === 'delivered').length

  return (
    <div className="dashboard">
      <div className="container">
        <h1 className="dashboard-title">My Dashboard</h1>

        {user && (
          <div className="user-card">
            <div className="user-avatar">
              <span>{user.name.charAt(0)}</span>
            </div>
            <div className="user-info">
              <h2>{user.name}</h2>
              <p className="user-email">{user.email}</p>
              <p className="user-phone">{user.phone}</p>
            </div>
            <div className="user-stats">
              <div className="stat-item">
                <span className="stat-value">{orders.length}</span>
                <span className="stat-label">Total Orders</span>
              </div>
            </div>
          </div>
        )}

        <div className="dashboard-tabs">
          <button
            className={activeTab === 'overview' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={activeTab === 'orders' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('orders')}
          >
            Order History
          </button>
          <button
            className={activeTab === 'profile' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Orders</h3>
                  <p className="stat-number">{orders.length}</p>
                </div>
                <div className="stat-card">
                  <h3>Active Orders</h3>
                  <p className="stat-number">{pendingOrders}</p>
                </div>
                <div className="stat-card">
                  <h3>Delivered</h3>
                  <p className="stat-number">{deliveredOrders}</p>
                </div>
                <div className="stat-card">
                  <h3>Total Spent</h3>
                  <p className="stat-number">{formatINRWithDecimals(totalSpent)}</p>
                </div>
              </div>
              <div className="recent-orders">
                <h3>Recent Orders</h3>
                {orders.length === 0 ? (
                  <p className="no-data">No orders yet. <Link to="/">Start ordering!</Link></p>
                ) : (
                  orders.slice(0, 3).map((order) => (
                    <div key={order._id} className="order-card-mini">
                      <div className="order-info-mini">
                        <span className="order-id">{order.orderId}</span>
                        <span className="order-date">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <span
                        className="order-status-mini"
                        style={{ color: getStatusColor(order.status) }}
                      >
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-section">
              <h2>Order History</h2>
              {orders.length === 0 ? (
                <div className="no-orders">
                  <p>You haven&apos;t placed any orders yet.</p>
                  <Link to="/" className="btn btn-primary">
                    Browse Pizzas
                  </Link>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map((order) => (
                    <div key={order._id} className="order-card">
                      <div className="order-header">
                        <div>
                          <h3>Order #{order.orderId}</h3>
                          <p className="order-date">
                            Placed on{' '}
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <span
                          className="order-status"
                          style={{
                            backgroundColor: getStatusColor(order.status) + '20',
                            color: getStatusColor(order.status)
                          }}
                        >
                          {getStatusLabel(order.status)}
                        </span>
                      </div>
                      <div className="order-items">
                        <ul>
                          {order.items.map((item, i) => (
                            <li key={i}>
                              {item.pizzaName} ({item.size}) x{item.quantity} - {formatINRWithDecimals(item.price * item.quantity)}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="order-footer">
                        <span className="order-total">
                          Total: {formatINRWithDecimals(order.totalAmount)}
                        </span>
                        {order.status === 'pending' && (
                          <button
                            className="btn btn-outline btn-small"
                            onClick={() => navigate('/')}
                          >
                            View Status
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="profile-section">
              <h2>Profile Information</h2>
              <div className="profile-info">
                <div className="info-item">
                  <label>Full Name</label>
                  <p>{user?.name}</p>
                </div>
                <div className="info-item">
                  <label>Email</label>
                  <p>{user?.email}</p>
                </div>
                <div className="info-item">
                  <label>Phone Number</label>
                  <p>{user?.phone}</p>
                </div>
                <div className="info-item">
                  <label>Role</label>
                  <p>{user?.role === 'admin' ? 'Administrator' : 'Customer'}</p>
                </div>
              </div>
              <p className="profile-note">
                To update your profile information, please contact support.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
