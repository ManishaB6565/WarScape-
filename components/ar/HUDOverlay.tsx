'use client'

import { motion } from 'framer-motion'
import { FiActivity, FiTarget, FiAlertTriangle, FiBattery, FiTrendingUp } from 'react-icons/fi'

export function HUDOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute top-6 left-6 right-6 glassmorphic border border-primary/50 rounded-lg p-4 pointer-events-auto max-w-3xl"
      >
        <div className="grid grid-cols-5 gap-4">
          <div className="flex items-center gap-2">
            <FiActivity className="w-5 h-5 text-primary animate-spin" />
            <div>
              <p className="text-xs text-muted-foreground">RADAR</p>
              <p className="text-sm font-semibold text-primary">ACTIVE</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">UNITS</p>
            <p className="text-sm font-semibold text-foreground">5/12</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">THREAT</p>
            <p className="text-sm font-semibold text-secondary">HIGH</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">ACCURACY</p>
            <p className="text-sm font-semibold text-green-400">92%</p>
          </div>
          <div className="flex items-center gap-2">
            <FiBattery className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">POWER</p>
              <p className="text-sm font-semibold text-primary">87%</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Left Sidebar - Unit Info */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute left-6 top-32 glassmorphic border border-primary/50 rounded-lg p-4 w-64 pointer-events-auto"
      >
        <h3 className="text-sm font-semibold text-primary mb-4 uppercase">ACTIVE UNITS</h3>
        <div className="space-y-2">
          {[
            { name: 'Alpha Squad', status: 'COMBAT_READY', morale: 95 },
            { name: 'Bravo Team', status: 'DEPLOYED', morale: 88 },
            { name: 'Charlie Armor', status: 'MOVING', morale: 92 },
          ].map((unit, idx) => (
            <div
              key={idx}
              className="p-2 bg-foreground/5 rounded border border-primary/20 cursor-pointer hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-foreground">{unit.name}</span>
                <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded">
                  {unit.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-foreground/10 rounded-full h-1.5">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${unit.morale}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{unit.morale}%</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right Sidebar - Threats */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute right-6 top-32 glassmorphic border border-secondary/50 rounded-lg p-4 w-64 pointer-events-auto"
      >
        <div className="flex items-center gap-2 mb-4">
          <FiAlertTriangle className="w-4 h-4 text-secondary" />
          <h3 className="text-sm font-semibold text-secondary uppercase">THREATS DETECTED</h3>
        </div>
        <div className="space-y-2">
          {[
            { name: 'Enemy Battalion', distance: '2.3km', threat: 'HIGH' },
            { name: 'Air Defense', distance: '1.8km', threat: 'CRITICAL' },
          ].map((threat, idx) => (
            <div
              key={idx}
              className={`p-2 rounded border ${
                threat.threat === 'CRITICAL'
                  ? 'bg-red-500/10 border-red-500/30'
                  : 'bg-orange-500/10 border-orange-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-foreground">{threat.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded font-semibold ${
                    threat.threat === 'CRITICAL'
                      ? 'bg-red-500/30 text-red-300'
                      : 'bg-orange-500/30 text-orange-300'
                  }`}
                >
                  {threat.threat}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Distance: {threat.distance}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-6 left-6 right-6 glassmorphic border border-primary/50 rounded-lg p-4 pointer-events-auto"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-primary uppercase">MISSION: Operation Nexus</h3>
          <span className="text-sm font-semibold text-primary">45% Complete</span>
        </div>
        <div className="w-full bg-foreground/10 rounded-full h-2 mb-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '45%' }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Objective: Secure checkpoint and establish perimeter</span>
          <span>ETA: 18:35 UTC</span>
        </div>
      </motion.div>

      {/* Corner Indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute top-4 right-4 text-xs font-mono text-muted-foreground pointer-events-auto"
      >
        <div className="text-right">
          <p>N: 42.1234</p>
          <p>W: -71.5678</p>
          <p>ELEVATION: 245m</p>
        </div>
      </motion.div>

      {/* Mini Radar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-6 right-6 w-32 h-32 glassmorphic border border-primary/50 rounded-lg p-3 pointer-events-auto"
      >
        <div className="relative w-full h-full bg-foreground/5 rounded">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#00d9ff" strokeWidth="0.5" opacity="0.3" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#00d9ff" strokeWidth="0.5" opacity="0.3" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="#00d9ff" strokeWidth="0.5" opacity="0.3" />

            {/* Friendly units */}
            <circle cx="50" cy="50" r="2" fill="#00ff00" />
            <circle cx="60" cy="45" r="2" fill="#00ff00" />
            <circle cx="40" cy="55" r="2" fill="#00ff00" />

            {/* Enemy units */}
            <circle cx="70" cy="30" r="2" fill="#ff4444" />
            <circle cx="65" cy="20" r="2" fill="#ff4444" />

            {/* Center dot */}
            <line x1="50" y1="40" x2="50" y2="35" stroke="#00d9ff" strokeWidth="0.5" />
          </svg>

          {/* Sweeping line */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 origin-center"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(0, 217, 255, 0.3) 10deg, transparent 20deg)',
              borderRadius: '0.5rem',
            }}
          />

          <p className="absolute bottom-1 left-1 text-xs text-primary font-semibold">SCAN</p>
        </div>
      </motion.div>
    </div>
  )
}
