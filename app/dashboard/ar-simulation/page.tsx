'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import { FiX, FiMenu, FiZoomIn, FiZoomOut, FiRotateCw } from 'react-icons/fi'
import { HUDOverlay } from '@/components/ar/HUDOverlay'

const ARScene = dynamic(() => import('@/components/ar/ARScene').then((m) => ({ default: m.ARScene })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-foreground/5">
      <div className="space-y-4 text-center">
        <div className="w-16 h-16 border-4 border-primary border-t-secondary rounded-full animate-spin mx-auto" />
        <p className="text-foreground font-semibold">Initializing AR Battlefield...</p>
      </div>
    </div>
  ),
})

export default function ARSimulationPage() {
  const [showControls, setShowControls] = useState(true)
  const [simulationActive, setSimulationActive] = useState(false)
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    // Auto-start simulation after a brief delay
    const timer = setTimeout(() => setSimulationActive(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative w-full h-[calc(100vh-80px)] bg-background overflow-hidden"
    >
      {/* Canvas Container */}
      <div className="w-full h-full relative">
        {simulationActive && (
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center bg-foreground/5">
                <div className="space-y-4 text-center">
                  <div className="w-16 h-16 border-4 border-primary border-t-secondary rounded-full animate-spin mx-auto" />
                  <p className="text-foreground font-semibold">Initializing AR Battlefield...</p>
                </div>
              </div>
            }
          >
            <ARScene />
          </Suspense>
        )}

        {/* HUD Overlay */}
        {simulationActive && <HUDOverlay />}

        {/* Control Panel - Top Right */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-6 right-6 z-20 pointer-events-auto"
        >
          <AnimatePresence>
            {showControls && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glassmorphic border border-primary/50 rounded-lg p-4 space-y-3 w-56"
              >
                <h3 className="text-sm font-semibold text-primary uppercase">AR Controls</h3>

                <div className="space-y-2">
                  <button className="w-full px-3 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors text-sm font-semibold flex items-center justify-center gap-2">
                    <FiZoomIn className="w-4 h-4" />
                    Zoom In
                  </button>
                  <button className="w-full px-3 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors text-sm font-semibold flex items-center justify-center gap-2">
                    <FiZoomOut className="w-4 h-4" />
                    Zoom Out
                  </button>
                  <button className="w-full px-3 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors text-sm font-semibold flex items-center justify-center gap-2">
                    <FiRotateCw className="w-4 h-4" />
                    Reset View
                  </button>
                </div>

                <div className="border-t border-border/40 pt-3 space-y-2">
                  <label className="text-xs text-muted-foreground font-semibold">View Mode</label>
                  <select className="w-full bg-input border border-border/50 rounded px-2 py-1 text-xs text-foreground focus:border-primary focus:outline-none">
                    <option>Top-Down</option>
                    <option>3D Perspective</option>
                    <option>First Person</option>
                    <option>Strategic</option>
                  </select>
                </div>

                <div className="border-t border-border/40 pt-3 space-y-2">
                  <label className="text-xs text-muted-foreground font-semibold">Simulation Speed</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      defaultValue="1"
                      className="flex-1 h-1 bg-foreground/10 rounded-full cursor-pointer"
                    />
                    <span className="text-xs font-semibold text-primary">1x</span>
                  </div>
                </div>

                <div className="border-t border-border/40 pt-3 space-y-2">
                  <label className="text-xs text-muted-foreground font-semibold">Layers</label>
                  <div className="space-y-1">
                    {[
                      { label: 'Friendly Units', enabled: true },
                      { label: 'Enemy Forces', enabled: true },
                      { label: 'Threats', enabled: true },
                      { label: 'Waypoints', enabled: true },
                    ].map((layer, idx) => (
                      <label key={idx} className="flex items-center gap-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={layer.enabled}
                          className="w-3 h-3 rounded border border-border/50 cursor-pointer"
                        />
                        <span className="text-muted-foreground">{layer.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setShowControls(!showControls)}
            className="mt-3 p-2 rounded bg-primary/20 hover:bg-primary/30 text-primary transition-colors"
          >
            {showControls ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </motion.div>

        {/* Info Popup - Center */}
        <AnimatePresence>
          {!simulationActive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex items-center justify-center z-30 pointer-events-auto"
            >
              <div className="glassmorphic border border-primary/50 rounded-lg p-8 max-w-md text-center space-y-6">
                <h2 className="text-2xl font-bold neon-glow">AR Simulation</h2>
                <p className="text-muted-foreground">
                  Initializing tactical battlefield visualization. This immersive experience showcases real-time unit
                  positioning, threat detection, and mission waypoints.
                </p>
                <div className="w-16 h-16 border-4 border-primary border-t-secondary rounded-full animate-spin mx-auto" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="absolute bottom-4 left-4 text-xs font-mono text-muted-foreground pointer-events-none"
        >
          <div className="space-y-1">
            <p>FRAME RATE: 60 FPS</p>
            <p>LATENCY: 15ms</p>
            <p>UNITS TRACKED: 5</p>
            <p>THREATS ACTIVE: 2</p>
          </div>
        </motion.div>
      </div>
    </motion.main>
  )
}
