'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiArrowRight, FiActivity, FiMap, FiTarget, FiShield, FiTrendingUp, FiSettings } from 'react-icons/fi'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background hud-grid relative overflow-hidden">
      {/* Grid Background Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/40 backdrop-blur-sm sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center">
              <FiActivity className="w-5 h-5 text-background neon-glow" />
            </div>
            <span className="text-xl font-bold neon-glow">WarScape</span>
          </div>
          <Link
            href="/login"
            className="px-6 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors button-glow"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <motion.div
                className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30"
                variants={itemVariants}
              >
                <span className="text-sm text-primary">Next Generation Tactical Training</span>
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                Command the{' '}
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Battlefield
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience augmented reality military training with real-time tactical visualization, AI-powered mission planning, and immersive 3D battlefields.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/login"
                className="px-8 py-3 bg-primary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all button-glow flex items-center justify-center gap-2"
              >
                Get Started
                <FiArrowRight />
              </Link>
              <button className="px-8 py-3 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors button-glow">
                View Demo
              </button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Active Units</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">15ms</div>
                <div className="text-sm text-muted-foreground">AR Latency</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative h-96 md:h-full">
            <div className="absolute inset-0 glassmorphic rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="w-32 h-32 mx-auto mb-4 relative"
                  >
                    <div className="absolute inset-0 border-2 border-transparent border-t-primary border-r-secondary rounded-full pulse-glow" />
                    <div className="absolute inset-4 border border-primary/30 rounded-full" />
                  </motion.div>
                  <p className="text-foreground font-semibold">AR Battlefield Simulation Active</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Core Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tactical tools for modern military training and operations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: FiActivity,
              title: 'Real-time Radar',
              description: 'Live threat detection and unit tracking with 360-degree awareness',
            },
            {
              icon: FiMap,
              title: 'Mission Planner',
              description: 'Advanced route planning and waypoint optimization tools',
            },
            {
              icon: FiTarget,
              title: 'Target Analysis',
              description: 'AI-powered threat assessment and tactical recommendations',
            },
            {
              icon: FiShield,
              title: 'Defense Systems',
              description: 'Integrated air defense and perimeter protection planning',
            },
            {
              icon: FiTrendingUp,
              title: 'Analytics',
              description: 'Performance metrics and training progress tracking',
            },
            {
              icon: FiSettings,
              title: 'Customization',
              description: 'Flexible scenario configuration and training parameters',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glassmorphic p-6 rounded-lg border border-primary/30 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 cursor-pointer"
            >
              <feature.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="glassmorphic border border-primary/30 rounded-lg p-12 text-center space-y-6">
          <h2 className="text-4xl font-bold">Ready to Transform Your Training?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of military units using WarScape for advanced tactical training and mission planning.
          </p>
          <Link
            href="/login"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-secondary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all button-glow"
          >
            Start Your Training
          </Link>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/40 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
            <div className="flex items-center gap-2 mb-4">
              <FiActivity className="w-5 h-5 text-primary" />
              <span className="font-bold">WarScape</span>
            </div>
              <p className="text-sm text-muted-foreground">Advanced AR military training system</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Features</a></li>
                <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">About</a></li>
                <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition">Terms</a></li>
                <li><a href="#" className="hover:text-primary transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2026 WarScape. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-primary transition">Twitter</a>
              <a href="#" className="hover:text-primary transition">LinkedIn</a>
              <a href="#" className="hover:text-primary transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
