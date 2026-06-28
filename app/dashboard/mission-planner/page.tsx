'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiFilter, FiDownload, FiMapPin, FiClock, FiUsers, FiAlertTriangle } from 'react-icons/fi'
import missions from '@/data/missions.json'

interface Mission {
  id: string
  name: string
  objective: string
  location: string
  status: string
  priority: string
  progress: number
  units: number
  threats: number
  duration: number
  type: string
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function MissionPlanner() {
  const [missionList, setMissionList] = useState<Mission[]>([])
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setMissionList(missions as Mission[])
    if (missions.length > 0) {
      setSelectedMission(missions[0] as Mission)
    }
  }, [])

  const filteredMissions = missionList.filter((m) => {
    if (filter === 'all') return true
    if (filter === 'active') return m.status === 'active' || m.status === 'planning'
    if (filter === 'completed') return m.status === 'completed'
    return true
  })

  return (
    <motion.main
      className="p-6 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Mission Planner</h1>
          <p className="text-muted-foreground mt-1">Create and manage tactical missions</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors flex items-center gap-2">
            <FiFilter className="w-4 h-4" />
            Export
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all button-glow flex items-center gap-2">
            <FiPlus className="w-4 h-4" />
            New Mission
          </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Mission List */}
        <motion.div variants={itemVariants} className="lg:col-span-1 space-y-3">
          <div className="flex gap-2">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  filter === f
                    ? 'bg-primary/20 text-primary border border-primary/50'
                    : 'bg-foreground/5 text-muted-foreground hover:text-foreground'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
            {filteredMissions.map((mission) => (
              <motion.button
                key={mission.id}
                onClick={() => setSelectedMission(mission)}
                variants={itemVariants}
                className={`w-full glassmorphic border rounded-lg p-4 text-left transition-all ${
                  selectedMission?.id === mission.id
                    ? 'border-primary/50 bg-primary/10 shadow-lg shadow-primary/10'
                    : 'border-primary/30 hover:border-primary/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{mission.name}</h3>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-semibold whitespace-nowrap ${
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
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{mission.objective}</p>
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`px-2 py-0.5 rounded ${
                      mission.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : mission.status === 'planning'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-gray-500/20 text-gray-400'
                    }`}
                  >
                    {mission.status.toUpperCase()}
                  </span>
                  <span className="text-primary font-semibold">{mission.progress}%</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Mission Details & Map */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          {selectedMission && (
            <>
              {/* Battlefield Map Placeholder */}
              <div className="glassmorphic border border-primary/30 rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 aspect-video flex items-center justify-center relative">
                  <div className="text-center space-y-4">
                    <div className="inline-block p-4 bg-foreground/10 rounded-lg">
                      <FiMapPin className="w-12 h-12 text-primary mx-auto" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Battlefield Visualization</h3>
                      <p className="text-sm text-muted-foreground">Launch AR Simulation to see 3D battlefield</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mission Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{selectedMission.name}</h2>
                    <p className="text-muted-foreground">{selectedMission.objective}</p>
                  </div>

                  <div className="space-y-3 border-t border-border/40 pt-4">
                    <div className="flex items-center gap-3">
                      <FiMapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="text-sm font-semibold">{selectedMission.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FiClock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="text-sm font-semibold">{selectedMission.duration} minutes</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FiUsers className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Units</p>
                        <p className="text-sm font-semibold">{selectedMission.units} deployed</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FiAlertTriangle className="w-5 h-5 text-secondary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Threats</p>
                        <p className="text-sm font-semibold text-secondary">{selectedMission.threats} detected</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold mb-3 uppercase tracking-wider">Progress</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Completion</span>
                        <span className="font-bold text-primary">{selectedMission.progress}%</span>
                      </div>
                      <div className="bg-foreground/10 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedMission.progress}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border/40 pt-4">
                    <h3 className="text-sm font-semibold mb-3 uppercase tracking-wider">Mission Type</h3>
                    <div className="space-y-2">
                      <div className="px-4 py-2 bg-foreground/5 rounded capitalize text-sm font-semibold">
                        {selectedMission.type}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border/40 pt-4">
                    <h3 className="text-sm font-semibold mb-3 uppercase tracking-wider">Status</h3>
                    <span
                      className={`inline-block px-4 py-2 rounded font-semibold text-sm capitalize ${
                        selectedMission.status === 'active'
                          ? 'bg-green-500/20 text-green-400'
                          : selectedMission.status === 'planning'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {selectedMission.status}
                    </span>
                  </div>

                  <button className="w-full px-4 py-2 bg-gradient-to-r from-primary to-secondary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all button-glow">
                    Edit Mission
                  </button>
                </motion.div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </motion.main>
  )
}
