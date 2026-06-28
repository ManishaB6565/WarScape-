'use client'

import { motion } from 'framer-motion'
import { FiBook, FiAward, FiClock, FiBarChart2, FiPlay } from 'react-icons/fi'

const trainingModules = [
  {
    id: 1,
    title: 'Tactical Combat Training',
    description: 'Master offensive and defensive combat strategies',
    difficulty: 'Advanced',
    duration: 180,
    progress: 75,
    instructor: 'Commander Smith',
  },
  {
    id: 2,
    title: 'Leadership Fundamentals',
    description: 'Develop key leadership and decision-making skills',
    difficulty: 'Intermediate',
    duration: 120,
    progress: 45,
    instructor: 'Captain Johnson',
  },
  {
    id: 3,
    title: 'Communication Protocol',
    description: 'Learn secure military communication systems',
    difficulty: 'Beginner',
    duration: 90,
    progress: 100,
    instructor: 'Sergeant Williams',
  },
  {
    id: 4,
    title: 'AR System Mastery',
    description: 'Advanced augmented reality battlefield training',
    difficulty: 'Advanced',
    duration: 240,
    progress: 20,
    instructor: 'Tech Specialist Davis',
  },
  {
    id: 5,
    title: 'Supply Chain Management',
    description: 'Logistics and supply line optimization',
    difficulty: 'Intermediate',
    duration: 150,
    progress: 60,
    instructor: 'Lieutenant Brown',
  },
  {
    id: 6,
    title: 'Emergency Response',
    description: 'Crisis management and rapid response protocols',
    difficulty: 'Advanced',
    duration: 200,
    progress: 30,
    instructor: 'Commander Miller',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function TrainingPage() {
  return (
    <motion.main
      className="p-6 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold mb-2">Training Academy</h1>
        <p className="text-muted-foreground">Develop combat and operational skills with comprehensive training modules</p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: FiBook, label: 'Total Courses', value: '12' },
          { icon: FiAward, label: 'Completed', value: '3' },
          { icon: FiClock, label: 'Hours Trained', value: '145' },
          { icon: FiBarChart2, label: 'Average Score', value: '92%' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="glassmorphic border border-primary/30 rounded-lg p-4"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded bg-primary/20">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Training Grid */}
      <motion.div variants={itemVariants} className="space-y-3">
        <h2 className="text-lg font-semibold">Available Modules</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainingModules.map((module, idx) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              className="glassmorphic border border-primary/30 rounded-lg overflow-hidden hover:border-primary/50 transition-all cursor-pointer group"
            >
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-foreground mb-1">{module.title}</div>
                  <div className="text-xs text-muted-foreground">{module.instructor}</div>
                </div>
                <button className="p-2 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-background transition-all">
                  <FiPlay className="w-5 h-5 fill-current" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                <p className="text-sm text-muted-foreground">{module.description}</p>

                <div className="space-y-3 border-t border-border/40 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`px-2 py-1 rounded font-semibold ${
                        module.difficulty === 'Beginner'
                          ? 'bg-green-500/20 text-green-400'
                          : module.difficulty === 'Intermediate'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {module.difficulty}
                    </span>
                    <span className="text-muted-foreground flex items-center gap-1">
                      <FiClock className="w-3 h-3" />
                      {module.duration}m
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2 text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="text-primary font-semibold">{module.progress}%</span>
                    </div>
                    <div className="bg-foreground/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${module.progress}%` }}
                        transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                  </div>

                  <button className="w-full px-3 py-2 mt-2 rounded border border-primary/50 text-primary hover:bg-primary/10 transition-colors text-xs font-semibold">
                    {module.progress === 100 ? 'Retake' : 'Continue'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.main>
  )
}
