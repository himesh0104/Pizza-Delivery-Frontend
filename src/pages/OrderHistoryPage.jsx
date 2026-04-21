import { useEffect, useState } from 'react'
import { api } from '../api/client'
import { useAuth } from '../context/AuthContext'

const statusOrder = ['PENDING', 'PREPARING', 'DELIVERED']

export default function OrderHistoryPage() {
  const { token, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token || !isAuthenticated) {
      setLoading(false)
      return
    }
    api
      .getOrders({}, token)
      .then((res) => setOrders(res.data || []))
      .catch((err) => {
        const unauthorized = /401|unauthorized|invalid.*token|expired.*token/i.test(String(err?.message || ''))
        if (!unauthorized) {
          console.error('Failed to fetch orders:', err)
        }
        setOrders([])
      })
      .finally(() => setLoading(false))
  }, [token, isAuthenticated])

  if (!isAuthenticated) {
    return <div className="pt-36 pb-20 text-center">Please sign in to view your orders.</div>
  }

  return (
    <section className="max-w-4xl mx-auto px-6 pt-32 pb-20">
      <h1 className="font-serif text-3xl mb-6">Order History</h1>
      {loading ? (
        <p className="text-charcoal/60">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-charcoal/60">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="p-5 border border-charcoal/10 bg-white/70">
              <div className="flex justify-between gap-4">
                <div>
                  <p className="text-sm text-charcoal/50">Order</p>
                  <p className="font-medium">{order.orderCode}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-charcoal/50">Total</p>
                  <p className="font-serif text-lg">₹{Math.round(Number(order.totalAmount || 0))}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                {statusOrder.map((status) => {
                  const currentIndex = statusOrder.indexOf(String(order.status || '').toUpperCase())
                  const stepIndex = statusOrder.indexOf(status)
                  const active = currentIndex >= stepIndex
                  return (
                    <div key={status} className={`text-xs px-3 py-1 border ${active ? 'bg-charcoal text-cream' : 'text-charcoal/50'}`}>
                      {status}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
