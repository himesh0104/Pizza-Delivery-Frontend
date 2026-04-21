import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { api } from '../api/client'
import { useToast } from '../context/ToastContext'
import { CartItemSkeleton } from './LoadingSkeletons'

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, updateCartItem, removeCartItem, clearCart, calculateTotal, itemCount } = useCart()
  const { token, isAuthenticated } = useAuth()
  const { pushToast } = useToast()
  const [couponCode, setCouponCode] = useState('')
  const [couponDiscount, setCouponDiscount] = useState(0)
  const [placingOrder, setPlacingOrder] = useState(false)

  const items = cart?.items || []
  const total = calculateTotal()
  const finalTotal = Math.max(total - couponDiscount, 0)

  const placeOrder = async () => {
    if (!isAuthenticated || !token || items.length === 0) return
    try {
      setPlacingOrder(true)
      await api.createOrder(
        {
          deliveryAddress: {
            street: 'Updated by user',
            city: 'City',
            state: 'State',
            zipCode: '000000'
          },
          paymentMethod: 'cash-on-delivery',
          couponCode: couponCode || undefined
        },
        token
      )
      await clearCart()
      pushToast('Order placed successfully.', 'success')
      onClose()
    } catch {
      pushToast('Failed to place order. Try again.', 'error')
    } finally {
      setPlacingOrder(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[61] w-full max-w-md bg-cream shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 md:px-8 py-6 border-b border-charcoal/8">
              <div>
                <h2 className="font-serif text-xl">Your Order</h2>
                <p className="text-xs text-charcoal/40 mt-1">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-4 relative">
              {!cart ? (
                <div className="space-y-1">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <CartItemSkeleton key={idx} />
                  ))}
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <p className="font-script text-gold text-2xl mb-3">Empty table...</p>
                  <p className="text-charcoal/40 text-sm">
                    Browse the menu and add something<br />that speaks to your soul.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {items.map((item, i) => (
                    <motion.div
                      key={item.id || i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      className="py-4 border-b border-charcoal/6 last:border-0"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-base truncate">
                            {item.pizzaName || item.name || 'Custom Pizza'}
                          </h4>
                          <p className="text-xs text-charcoal/40 mt-1">
                            {item.size && `${item.size}`}
                            {item.crust && ` · ${item.crust}`}
                          </p>
                          {item.toppings?.length > 0 && (
                            <p className="text-xs text-charcoal/30 mt-0.5">
                              + {item.toppings.join(', ')}
                            </p>
                          )}
                        </div>
                        <p className="font-serif text-sm text-charcoal/70 whitespace-nowrap">
                          ₹{Math.round(item.price * item.quantity)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              if (item.quantity <= 1) {
                                removeCartItem(item.id)
                              } else {
                                updateCartItem(item.id, item.quantity - 1)
                              }
                            }}
                            className="w-7 h-7 flex items-center justify-center border border-charcoal/15 text-charcoal/50 hover:bg-charcoal hover:text-cream transition-all duration-300 text-xs"
                          >
                            −
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateCartItem(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center border border-charcoal/15 text-charcoal/50 hover:bg-charcoal hover:text-cream transition-all duration-300 text-xs"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeCartItem(item.id)}
                          className="text-xs text-charcoal/30 hover:text-red-600 transition-colors uppercase tracking-wider"
                        >
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="border-t border-charcoal/10 px-6 md:px-8 py-6 bg-cream sticky bottom-0 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
              >
                {/* Clear Cart */}
                <div className="flex justify-between items-center mb-4">
                  <button
                onClick={async () => {
                  await clearCart()
                  pushToast('Cart cleared.')
                }}
                    className="text-xs text-charcoal/30 hover:text-charcoal transition-colors uppercase tracking-wider"
                  >
                    Clear All
                  </button>
                </div>

                {/* Total */}
                <div className="flex justify-between items-baseline mb-6">
                  <span className="text-xs tracking-[0.15em] uppercase text-charcoal/40">Total</span>
                  <span className="font-serif text-2xl">₹{Math.round(finalTotal)}</span>
                </div>

                <div className="flex gap-2 mb-4">
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon"
                    className="flex-1 px-3 py-2 border border-charcoal/15 text-xs"
                  />
                  <button
                    className="px-3 py-2 border border-charcoal/20 text-xs"
                    onClick={async () => {
                      if (!couponCode) return
                      try {
                        const res = await api.validateCoupon(couponCode, total)
                        setCouponDiscount(res.data.discountAmount || 0)
                        pushToast('Coupon applied.', 'success')
                      } catch {
                        setCouponDiscount(0)
                        pushToast('Invalid coupon.', 'error')
                      }
                    }}
                  >
                    Apply
                  </button>
                </div>

                {/* Checkout CTA */}
                <button
                  className="w-full btn-primary justify-center py-4"
                  disabled={!isAuthenticated || placingOrder}
                  onClick={placeOrder}
                >
                  {placingOrder ? 'Placing Order...' : 'Proceed to Checkout'}
                </button>

                <p className="text-center text-xs text-charcoal/30 mt-3">
                  Free delivery on orders above ₹799
                </p>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
