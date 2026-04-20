import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const result = await register(name, email, password, phone)
    setLoading(false)
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
          alt="Restaurant ambience"
          className="img-cover"
        />
        <div className="absolute inset-0 bg-charcoal/30" />
        <div className="absolute bottom-12 left-12 right-12">
          <p className="font-script text-gold-light text-xl mb-2">Join the family</p>
          <p className="font-serif text-4xl text-white">Si Nonna's</p>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-sm"
        >
          <Link to="/" className="inline-block mb-12">
            <span className="font-serif text-2xl">Si Nonna's</span>
          </Link>

          <h1 className="font-serif text-3xl mb-2">Create Account</h1>
          <p className="text-charcoal/50 text-sm mb-8">Join our family. A seat at Nonna's table awaits.</p>

          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-charcoal/40 mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-transparent border border-charcoal/15 text-charcoal text-sm focus:border-olive focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-charcoal/40 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-transparent border border-charcoal/15 text-charcoal text-sm focus:border-olive focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-charcoal/40 mb-2">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 bg-transparent border border-charcoal/15 text-charcoal text-sm focus:border-olive focus:outline-none transition-colors"
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-charcoal/40 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 bg-transparent border border-charcoal/15 text-charcoal text-sm focus:border-olive focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary justify-center py-4 disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Join the Family'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-charcoal/40">
            Already a member?{' '}
            <Link to="/login" className="text-olive hover:text-charcoal transition-colors underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
