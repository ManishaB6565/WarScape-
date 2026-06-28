'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiActivity, FiEye, FiEyeOff, FiArrowRight, FiUser, FiLock } from 'react-icons/fi'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [soldierId, setSoldierId] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          soldierId,
          password,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.message || 'Login failed')
        return
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      router.push('/dashboard')
    } catch (error) {
      alert('Backend connection failed. Make sure backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background hud-grid relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-3 mb-12">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center">
            <FiActivity className="w-7 h-7 text-background neon-glow" />
          </div>
          <span className="text-2xl font-bold neon-glow">WarScape</span>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glassmorphic border border-primary/30 rounded-lg p-8 space-y-6"
        >
          <div>
            <h1 className="text-2xl font-bold mb-2">Command Center Access</h1>
            <p className="text-sm text-muted-foreground">Enter your credentials to access the tactical system</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Soldier ID</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="WS-001"
                  value={soldierId}
                  onChange={(e) => setSoldierId(e.target.value)}
                  className="w-full bg-input border border-border/50 rounded py-2 pl-10 pr-4 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium">Password</label>
                <a href="#" className="text-xs text-primary hover:text-primary/80">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="password123"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-input border border-border/50 rounded py-2 pl-10 pr-10 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border border-border/50 cursor-pointer"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-muted-foreground cursor-pointer">
                Keep me connected
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all button-glow disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                  Initializing...
                </>
              ) : (
                <>
                  Access Command Center
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/30" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">New to WarScape?</span>
            </div>
          </div>

          <Link
            href="/"
            className="w-full px-6 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
          >
            Request Access
          </Link>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-6 text-center text-sm text-muted-foreground">
          <p>
            Need help? <a href="#" className="text-primary hover:text-primary/80">Contact Support</a>
          </p>
        </motion.div>
      </motion.div>

      <div className="fixed inset-0 pointer-events-none">
        <div className="scan-animation opacity-10 absolute inset-0 border-l-2 border-primary" />
      </div>
    </main>
  )
}