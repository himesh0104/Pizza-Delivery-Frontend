import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { api } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { MenuItemSkeleton } from '../components/LoadingSkeletons'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function MenuSection({ onAddToCart }) {
  const { token, isAuthenticated } = useAuth()
  const { pushToast } = useToast()
  const [activeCategory, setActiveCategory] = useState('Sourdough Pizzas')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [expandedItem, setExpandedItem] = useState(null)
  const [menuItems, setMenuItems] = useState([])
  const [wishlistSet, setWishlistSet] = useState(new Set())
  const [loading, setLoading] = useState(true)

  const menuCategories = useMemo(() => {
    const categories = [...new Set(menuItems.map((item) => item.category))]
    return categories.map((category) => ({ id: category, label: category, icon: '🍽️' }))
  }, [menuItems])

  useEffect(() => {
    let mounted = true
    api
      .getMenu()
      .then((res) => {
        if (!mounted) return
        setMenuItems(res.data || [])
      })
      .catch(() => {
        pushToast('Unable to load menu from server.', 'error')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!token) {
      setWishlistSet(new Set())
      return
    }
    api
      .getWishlist(token)
      .then((res) => {
        const ids = new Set((res.data || []).map((entry) => entry.menuItemId))
        setWishlistSet(ids)
      })
      .catch((err) => {
        const unauthorized = /401|unauthorized|invalid.*token|expired.*token/i.test(String(err?.message || ''))
        if (!unauthorized) {
          pushToast('Unable to load wishlist.', 'error')
        }
      })
  }, [token])

  const filteredItems = menuItems
    .filter((item) => item.category === activeCategory || !activeCategory)
    .filter((item) =>
      search ? item.name.toLowerCase().includes(search.toLowerCase()) : true
    )
    .filter((item) => {
      if (filter === 'all') return true
      return filter === 'veg'
        ? String(item.vegType).toLowerCase() === 'veg'
        : String(item.vegType).toLowerCase() === 'non_veg'
    })

  const toggleWishlist = async (menuItemId) => {
    if (!isAuthenticated || !token) return
    const inWishlist = wishlistSet.has(menuItemId)
    const updated = new Set(wishlistSet)
    if (inWishlist) {
      await api.removeWishlist(menuItemId, token)
      updated.delete(menuItemId)
      pushToast('Removed from wishlist.')
    } else {
      await api.addWishlist(menuItemId, token)
      updated.add(menuItemId)
      pushToast('Added to wishlist.', 'success')
    }
    setWishlistSet(updated)
  }

  return (
    <section id="menu" className="section-padding bg-cream-light relative">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-accent mb-3">Il Nostro Menu</p>
          <h2 className="font-serif text-heading mb-4">
            The <span className="italic">Menu</span>
          </h2>
          <p className="text-charcoal/50 text-sm max-w-md mx-auto">
            Every dish is a chapter in Nonna's story. Read carefully, choose with your heart.
          </p>
        </motion.div>

        <div className="max-w-md mx-auto mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu..."
            className="w-full px-4 py-3 border border-charcoal/15 bg-white/60 text-sm focus:outline-none focus:border-olive"
          />
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8"
        >
          {menuCategories.map((cat, idx) => (
            <button
              key={cat.id || idx}
              onClick={() => {
                setActiveCategory(cat.id || cat.label)
                setExpandedItem(null)
              }}
              className={`px-4 md:px-6 py-2 text-xs md:text-sm tracking-[0.1em] uppercase transition-all duration-500 ${
                activeCategory === (cat.id || cat.label)
                  ? 'bg-charcoal text-cream'
                  : 'text-charcoal/50 hover:text-charcoal border border-transparent hover:border-charcoal/20'
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Veg/Non-Veg Filter */}
        <div className="flex justify-center gap-6 mb-14">
          {[
            { value: 'all', label: 'All' },
            { value: 'veg', label: '● Vegetarian', color: 'text-green-700' },
            { value: 'non-veg', label: '● Non-Veg', color: 'text-red-700' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`text-xs tracking-[0.1em] uppercase transition-all duration-300 pb-1 ${
                filter === f.value
                  ? `${f.color || 'text-charcoal'} border-b border-current`
                  : 'text-charcoal/30 hover:text-charcoal/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Decorative Top Line */}
        <div className="h-[1px] bg-charcoal/10 mb-2" />

        {/* Menu Items — Diary Style */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {loading ? (
              <div>
                {Array.from({ length: 6 }).map((_, idx) => (
                  <MenuItemSkeleton key={idx} />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-16 text-center text-charcoal/30 font-script text-xl">
                No items here... yet.
              </div>
            ) : (
              filteredItems.map((item, i) => (
                <motion.div
                  key={item.id || i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-30px' }}
                  custom={i}
                  variants={fadeUp}
                >
                  {/* Menu Item Row */}
                  <div
                    className="group cursor-pointer py-5 md:py-6 border-b border-charcoal/8 hover:bg-cream/50 transition-colors duration-300 px-2 md:px-4"
                    onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          {/* Veg/Non-veg dot */}
                          <span className={`w-2 h-2 rounded-sm border flex-shrink-0 ${
                            String(item.vegType).toLowerCase() === 'veg' ? 'border-green-700 bg-green-700' : 'border-red-700 bg-red-700'
                          }`} />
                          <h3 className="font-serif text-lg md:text-xl group-hover:text-olive transition-colors duration-300 truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleWishlist(item.id)
                            }}
                            className="hidden sm:inline-block text-xs text-charcoal/50 hover:text-red-500"
                          >
                            {wishlistSet.has(item.id) ? '♥ Saved' : '♡ Save'}
                          </button>
                        </div>
                        <p className="text-charcoal/45 text-sm ml-5 line-clamp-1 group-hover:text-charcoal/60 transition-colors">
                          {item.description}
                        </p>
                      </div>

                      {/* Price + expand indicator */}
                      <div className="flex items-center gap-4 flex-shrink-0">
                            <span className="font-serif text-lg text-charcoal/70">₹{Math.round(Number(item.price || 0))}</span>
                        <motion.svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-4 h-4 text-charcoal/30"
                          animate={{ rotate: expandedItem === item.id ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </motion.svg>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {expandedItem === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 md:px-8 py-6 bg-white/60 border-b border-charcoal/8">
                          {/* Story */}
                          {item.story && (
                            <p className="font-script text-olive text-base mb-4 italic">
                              "{item.story}"
                            </p>
                          )}

                          {/* Ingredients */}
                          <div className="mb-6">
                            <p className="text-xs tracking-[0.15em] uppercase text-charcoal/30 mb-3">
                              Ingredients
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {(item.ingredients || []).map((ing) => (
                                <span
                                  key={ing}
                                  className="px-3 py-1 text-xs text-charcoal/60 border border-charcoal/10 bg-cream/80"
                                >
                                  {ing}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Add to Cart */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onAddToCart?.(item)
                            }}
                            className="btn-primary text-xs"
                          >
                            Add to Order — ₹{Math.round(Number(item.price || 0))}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* Decorative Bottom */}
        <div className="mt-12 text-center">
          <p className="font-script text-warm-stone text-sm">
            All prices inclusive of taxes • Sourdough base on all pizzas
          </p>
        </div>
      </div>
    </section>
  )
}
