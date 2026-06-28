'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { FiDownload, FiCalendar } from 'react-icons/fi'
import analyticsData from '@/data/analytics.json'

interface AnalyticsEntry {
  date: string
  missionsCompleted: number
  unitsDeployed: number
  averageAccuracy: number
  responseTime: number
  damageAssessment: number
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsEntry[]>([])

  useEffect(() => {
    setData(analyticsData as AnalyticsEntry[])
  }, [])

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const chartData = data.map((d) => ({
    ...d,
    date: formatDate(d.date),
  }))

  const stats = [
    {
      label: 'Total Missions',
      value: data.reduce((sum, d) => sum + d.missionsCompleted, 0),
      trend: '+15%',
    },
    {
      label: 'Avg Accuracy',
      value: (data.reduce((sum, d) => sum + d.averageAccuracy, 0) / data.length).toFixed(1) + '%',
      trend: '+2.3%',
    },
    {
      label: 'Avg Response',
      value: (data.reduce((sum, d) => sum + d.responseTime, 0) / data.length).toFixed(1) + 's',
      trend: '-0.4s',
    },
    {
      label: 'Total Deployed',
      value: data.reduce((sum, d) => sum + d.unitsDeployed, 0),
      trend: '+12%',
    },
  ]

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
          <h1 className="text-2xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Performance metrics and operational statistics</p>
        </div>
        <button className="px-4 py-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors flex items-center gap-2">
          <FiCalendar className="w-4 h-4" />
          Last 7 Days
        </button>
      </motion.div>

      {/* Statistics Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div key={idx} variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <div className="flex items-end gap-2">
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <span className="text-sm text-green-400 mb-1">↑ {stat.trend}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Missions & Accuracy Chart */}
        <motion.div
          variants={itemVariants}
          className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">Mission Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
              <XAxis dataKey="date" stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <YAxis stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} yAxisId="left" />
              <YAxis
                stroke="rgba(232, 240, 255, 0.5)"
                style={{ fontSize: '12px' }}
                yAxisId="right"
                orientation="right"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(20, 26, 53, 0.95)',
                  border: '1px solid rgba(0, 217, 255, 0.3)',
                  borderRadius: '8px',
                }}
                cursor={{ stroke: 'rgba(0, 217, 255, 0.2)' }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="missionsCompleted"
                stroke="#00d9ff"
                strokeWidth={2}
                dot={{ fill: '#00d9ff', r: 4 }}
                name="Missions"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="averageAccuracy"
                stroke="#ff6b35"
                strokeWidth={2}
                dot={{ fill: '#ff6b35', r: 4 }}
                name="Accuracy %"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Units Deployed Chart */}
        <motion.div
          variants={itemVariants}
          className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">Units Deployed</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
              <XAxis dataKey="date" stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <YAxis stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(20, 26, 53, 0.95)',
                  border: '1px solid rgba(0, 217, 255, 0.3)',
                  borderRadius: '8px',
                }}
                cursor={{ fill: 'rgba(0, 217, 255, 0.1)' }}
              />
              <Bar dataKey="unitsDeployed" fill="#00d9ff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Response Time & Damage */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          variants={itemVariants}
          className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">Response Time (seconds)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
              <XAxis dataKey="date" stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <YAxis stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(20, 26, 53, 0.95)',
                  border: '1px solid rgba(0, 217, 255, 0.3)',
                  borderRadius: '8px',
                }}
                cursor={{ stroke: 'rgba(0, 217, 255, 0.2)' }}
              />
              <Line
                type="monotone"
                dataKey="responseTime"
                stroke="#00ff88"
                strokeWidth={2}
                dot={{ fill: '#00ff88', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">Damage Assessment</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 217, 255, 0.1)" />
              <XAxis dataKey="date" stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <YAxis stroke="rgba(232, 240, 255, 0.5)" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(20, 26, 53, 0.95)',
                  border: '1px solid rgba(0, 217, 255, 0.3)',
                  borderRadius: '8px',
                }}
                cursor={{ fill: 'rgba(255, 107, 53, 0.1)' }}
              />
              <Bar dataKey="damageAssessment" fill="#ff6b35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Export Button */}
      <motion.button
        variants={itemVariants}
        className="w-full px-4 py-3 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors flex items-center justify-center gap-2 font-semibold"
      >
        <FiDownload className="w-4 h-4" />
        Export Report
      </motion.button>
    </motion.main>
  )
}
