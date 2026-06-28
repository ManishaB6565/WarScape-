'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiActivity,
  FiMap,
  FiTarget,
  FiBarChart2,
  FiSettings,
  FiBook,
  FiMenu,
  FiX,
  FiLogOut,
  FiBell,
  FiUser,
} from 'react-icons/fi'

interface NavItem {
  name: string
  href: string
  icon: React.ReactNode
  badge?: number
}

const navItems: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: <FiActivity className="w-5 h-5" /> },
  { name: 'Mission Planner', href: '/dashboard/mission-planner', icon: <FiMap className="w-5 h-5" /> },
  { name: 'AR Simulation', href: '/dashboard/ar-simulation', icon: <FiTarget className="w-5 h-5" />, badge: 1 },
  { name: 'Training', href: '/dashboard/training', icon: <FiBook className="w-5 h-5" /> },
  { name: 'Analytics', href: '/dashboard/analytics', icon: <FiBarChart2 className="w-5 h-5" /> },
  { name: 'Settings', href: '/dashboard/settings', icon: <FiSettings className="w-5 h-5" /> },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.3 }}
            className="w-64 border-r border-border/40 glassmorphic flex flex-col"
          >
            {/* Sidebar Header */}
            <div className="border-b border-border/40 p-4">
              <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center">
                  <FiActivity className="w-5 h-5 text-background neon-glow" />
                </div>
                <span className="text-lg font-bold neon-glow">WarScape</span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-primary/20 text-primary border border-primary/50 shadow-lg shadow-primary/10'
                        : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
                    }`}
                  >
                    {item.icon}
                    <span className="flex-1 text-sm font-medium">{item.name}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-secondary/20 text-secondary text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* Sidebar Footer */}
            <div className="border-t border-border/40 p-4 space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-all text-sm">
                <FiLogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b border-border/40 glassmorphic sticky top-0 z-10">
          <div className="px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-foreground/5 rounded-lg transition-colors"
            >
              {sidebarOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>

            <div className="flex-1 px-4 text-center">
              <h1 className="text-lg font-semibold neon-glow">TACTICAL COMMAND CENTER</h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-foreground/5 rounded-lg transition-colors">
                <FiBell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full pulse-glow" />
              </button>
              <button className="p-2 hover:bg-foreground/5 rounded-lg transition-colors">
                <FiUser className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
