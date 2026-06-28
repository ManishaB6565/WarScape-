'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiAlertTriangle,
  FiTrendingUp,
  FiClock,
  FiUsers,
  FiArrowRight,
  FiActivity,
  FiTarget,
} from 'react-icons/fi'
import missions from '@/data/missions.json'
import units from '@/data/units.json'

interface Mission {
  id: string
  name: string
  objective: string
  status: string
  progress: number
  priority: string
  units: number
  threats: number
}

interface Unit {
  id: string
  name: string
  type: string
  faction: string
  strength: number
  status: string
  morale: number
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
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

export default function Dashboard() {
  const [dashboardMissions, setDashboardMissions] = useState<Mission[]>([])
  const [dashboardUnits, setDashboardUnits] = useState<Unit[]>([])
  const [threats, setThreats] = useState(0)

  useEffect(() => {
    setDashboardMissions(missions as Mission[])
    setDashboardUnits(units as Unit[])
    setThreats(units.filter((u: Unit) => u.faction === 'enemy').reduce((sum: number, u: Unit) => sum + u.strength, 0))
  }, [])

  const activeMissions = dashboardMissions.filter((m) => m.status === 'active' || m.status === 'planning')
  const friendlyUnits = dashboardUnits.filter((u) => u.faction === 'friendly')
  const enemyForces = dashboardUnits.filter((u) => u.faction === 'enemy')
  const totalUnits = dashboardUnits.length

  return (
    <motion.main
      className="p-6 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: FiActivity,
            label: 'Active Missions',
            value: activeMissions.length,
            detail: `${activeMissions.reduce((sum, m) => sum + m.units, 0)} units deployed`,
            color: 'from-primary to-primary/50',
          },
          {
            icon: FiUsers,
            label: 'Total Forces',
            value: totalUnits,
            detail: `${friendlyUnits.length} friendly, ${enemyForces.length} detected`,
            color: 'from-secondary to-secondary/50',
          },
          {
            icon: FiAlertTriangle,
            label: 'Threat Level',
            value: threats,
            detail: `${enemyForces.length} enemy units detected`,
            color: 'from-orange-500 to-red-500',
          },
          {
            icon: FiClock,
            label: 'System Status',
            value: '99.9%',
            detail: 'All systems operational',
            color: 'from-green-500 to-emerald-500',
          },
        ].map((card, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`glassmorphic border border-primary/30 rounded-lg p-6 space-y-2`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">{card.label}</span>
              <div className={`p-2 rounded bg-gradient-to-br ${card.color} text-background`}>
                <card.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground">{card.value}</div>
            <div className="text-xs text-muted-foreground">{card.detail}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Missions */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Active Missions</h2>
            <Link href="/dashboard/mission-planner" className="text-primary text-sm hover:underline flex items-center gap-1">
              View All <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {activeMissions.slice(0, 3).map((mission) => (
              <motion.div
                key={mission.id}
                variants={itemVariants}
                className="glassmorphic border border-primary/30 rounded-lg p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{mission.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{mission.objective}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      mission.priority === 'critical'
                        ? 'bg-red-500/20 text-red-400'
                        : mission.priority === 'high'
                          ? 'bg-orange-500/20 text-orange-400'
                          : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {mission.priority.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <FiUsers className="w-4 h-4" />
                    <span>{mission.units} units</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <FiTarget className="w-4 h-4" />
                    <span>{mission.threats} threats</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-foreground/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mission.progress}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                  </div>
                  <span className="text-primary font-semibold">{mission.progress}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          variants={itemVariants}
          className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-6"
        >
          <h2 className="text-lg font-semibold">Force Composition</h2>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Friendly Units</span>
                <span className="font-semibold text-green-400">{friendlyUnits.length}</span>
              </div>
              <div className="bg-foreground/10 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${(friendlyUnits.length / totalUnits) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Enemy Forces</span>
                <span className="font-semibold text-red-400">{enemyForces.length}</span>
              </div>
              <div className="bg-foreground/10 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${(enemyForces.length / totalUnits) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 pt-6">
            <h3 className="text-sm font-semibold mb-4">Key Contacts</h3>
            <div className="space-y-2">
              {friendlyUnits.slice(0, 3).map((unit) => (
                <div key={unit.id} className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full pulse-glow" />
                  <span className="text-foreground">{unit.name}</span>
                  <span className="text-xs text-muted-foreground ml-auto capitalize">{unit.status}</span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/dashboard/ar-simulation"
            className="w-full px-4 py-2 bg-gradient-to-r from-primary to-secondary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all text-center text-sm button-glow"
          >
            Launch AR Simulation
          </Link>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        variants={itemVariants}
        className="glassmorphic border border-primary/30 rounded-lg p-6"
      >
        <h2 className="text-lg font-semibold mb-4">System Log</h2>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {[
            { time: '14:32:15', message: 'Alpha Squad entered combat zone', status: 'warning' },
            { time: '14:28:42', message: 'Enemy air defense detected on radar', status: 'alert' },
            { time: '14:25:00', message: 'Mission Nexus progress updated to 45%', status: 'info' },
            { time: '14:20:33', message: 'Bravo Team completed reconnaissance', status: 'success' },
            { time: '14:15:47', message: 'Charlie Armor reached checkpoint', status: 'info' },
          ].map((entry, index) => (
            <div key={index} className="flex items-center gap-3 text-xs py-2 border-b border-border/20 last:border-0">
              <span className="text-muted-foreground">{entry.time}</span>
              <div
                className={`w-2 h-2 rounded-full ${
                  entry.status === 'alert' ? 'bg-red-500' : entry.status === 'warning' ? 'bg-orange-500' : 'bg-green-500'
                }`}
              />
              <span className="text-muted-foreground">{entry.message}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.main>
  )
}
