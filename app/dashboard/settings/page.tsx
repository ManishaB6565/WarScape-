'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiToggleLeft, FiToggleRight, FiBell, FiLock, FiGlobe, FiActivity } from 'react-icons/fi'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

interface ToggleSetting {
  id: string
  label: string
  description: string
  enabled: boolean
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<ToggleSetting[]>([
    {
      id: 'notifications',
      label: 'Push Notifications',
      description: 'Receive real-time alerts for mission updates and threats',
      enabled: true,
    },
    {
      id: 'email_alerts',
      label: 'Email Alerts',
      description: 'Send mission completion and threat notifications via email',
      enabled: true,
    },
    {
      id: 'sound',
      label: 'Sound Effects',
      description: 'Enable tactical system sounds and notifications',
      enabled: true,
    },
    {
      id: 'dark_mode',
      label: 'Dark Mode',
      description: 'Use dark theme for command center interface',
      enabled: true,
    },
    {
      id: 'ar_haptics',
      label: 'AR Haptic Feedback',
      description: 'Enable haptic feedback in augmented reality simulations',
      enabled: true,
    },
    {
      id: 'auto_save',
      label: 'Auto-Save Missions',
      description: 'Automatically save mission progress every 5 minutes',
      enabled: true,
    },
  ])

  const toggleSetting = (id: string) => {
    setSettings(settings.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)))
  }

  return (
    <motion.main
      className="p-6 space-y-6 max-w-4xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Configure your account and system preferences</p>
      </motion.div>

      {/* Account Settings */}
      <motion.div variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded bg-primary/20">
            <FiLock className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">Account Settings</h2>
        </div>

        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Commander Name"
                className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Rank</label>
              <select className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground focus:border-primary focus:outline-none transition-all">
                <option>Commander</option>
                <option>Captain</option>
                <option>Lieutenant</option>
                <option>Sergeant</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="commander@warscape.mil"
              className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Unit Assignment</label>
            <select className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground focus:border-primary focus:outline-none transition-all">
              <option>Alpha Squad</option>
              <option>Bravo Team</option>
              <option>Charlie Armor</option>
              <option>Delta Force</option>
            </select>
          </div>

          <button className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-background rounded font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all button-glow">
            Save Changes
          </button>
        </div>
      </motion.div>

      {/* Notification Settings */}
      <motion.div variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded bg-primary/20">
            <FiBell className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">Notifications</h2>
        </div>

        <div className="space-y-3">
          {settings.slice(0, 3).map((setting) => (
            <div key={setting.id} className="flex items-center justify-between p-3 bg-foreground/5 rounded-lg">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground">{setting.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">{setting.description}</p>
              </div>
              <button
                onClick={() => toggleSetting(setting.id)}
                className="ml-4 flex-shrink-0 text-2xl transition-transform"
              >
                {setting.enabled ? (
                  <FiToggleRight className="w-6 h-6 text-primary" />
                ) : (
                  <FiToggleLeft className="w-6 h-6 text-muted-foreground" />
                )}
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Display Settings */}
      <motion.div variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded bg-primary/20">
            <FiGlobe className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">Display Settings</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Language</label>
            <select className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground focus:border-primary focus:outline-none transition-all">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Time Zone</label>
            <select className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground focus:border-primary focus:outline-none transition-all">
              <option>UTC-5 (EST)</option>
              <option>UTC-6 (CST)</option>
              <option>UTC-7 (MST)</option>
              <option>UTC-8 (PST)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Date Format</label>
            <select className="w-full bg-input border border-border/50 rounded py-2 px-3 text-foreground focus:border-primary focus:outline-none transition-all">
              <option>MM/DD/YYYY</option>
              <option>DD/MM/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* System Settings */}
      <motion.div variants={itemVariants} className="glassmorphic border border-primary/30 rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded bg-primary/20">
            <FiActivity className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">System Preferences</h2>
        </div>

        <div className="space-y-3">
          {settings.slice(3).map((setting) => (
            <div key={setting.id} className="flex items-center justify-between p-3 bg-foreground/5 rounded-lg">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground">{setting.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">{setting.description}</p>
              </div>
              <button
                onClick={() => toggleSetting(setting.id)}
                className="ml-4 flex-shrink-0 text-2xl transition-transform"
              >
                {setting.enabled ? (
                  <FiToggleRight className="w-6 h-6 text-primary" />
                ) : (
                  <FiToggleLeft className="w-6 h-6 text-muted-foreground" />
                )}
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div variants={itemVariants} className="glassmorphic border border-red-500/30 rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-red-400">Danger Zone</h2>

        <div className="space-y-3">
          <button className="w-full px-4 py-2 rounded border border-red-500/50 text-red-400 hover:bg-red-500/10 transition-colors text-sm font-semibold">
            Reset All Settings
          </button>
          <button className="w-full px-4 py-2 rounded border border-red-500/50 text-red-400 hover:bg-red-500/10 transition-colors text-sm font-semibold">
            Delete Account
          </button>
        </div>
      </motion.div>
    </motion.main>
  )
}
