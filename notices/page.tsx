'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { Bell, Star, Trash2, Archive } from 'lucide-react'

const notices = [
  {
    id: 1,
    title: 'Mid-Term Examination Schedule Released',
    body: 'The mid-term examination schedule for all courses has been released. Students are requested to check their exam timetable on the portal. Exams will commence from 15th December 2024.',
    priority: 'high',
    date: '2024-11-15',
    category: 'Exam',
    starred: true,
  },
  {
    id: 2,
    title: 'Library Closure Notice',
    body: 'The central library will be closed for renovation from 20th to 27th November. Digital resources will remain accessible. Thank you for your patience.',
    priority: 'medium',
    date: '2024-11-14',
    category: 'Campus',
    starred: false,
  },
  {
    id: 3,
    title: 'Scholarship Application Deadline Extended',
    body: 'The deadline for scholarship applications has been extended to 25th November 2024. Eligible students are encouraged to apply through the student portal.',
    priority: 'medium',
    date: '2024-11-13',
    category: 'Admissions',
    starred: false,
  },
  {
    id: 4,
    title: 'New Online Course Available',
    body: 'A new online elective course "Artificial Intelligence Fundamentals" is now available for registration. Limited seats available. Register before 10th December.',
    priority: 'low',
    date: '2024-11-12',
    category: 'Academics',
    starred: false,
  },
  {
    id: 5,
    title: 'Campus Placement Drive',
    body: 'Major tech companies will visit campus for recruitment on 1st December 2024. Interested students should update their profiles and register for the drive.',
    priority: 'high',
    date: '2024-11-11',
    category: 'Placement',
    starred: false,
  },
]

const priorityColors: Record<'high' | 'medium' | 'low', { bg: string; text: string; badge: string }> = {
  high: { bg: 'bg-red-500/20', text: 'text-red-400', badge: 'bg-red-500/10 text-red-400' },
  medium: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', badge: 'bg-yellow-500/10 text-yellow-400' },
  low: { bg: 'bg-green-500/20', text: 'text-green-400', badge: 'bg-green-500/10 text-green-400' },
}

export default function NoticesPage() {
  const [selectedNotice, setSelectedNotice] = useState<(typeof notices)[0] | null>(null)
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')
  const [starredOnly, setStarredOnly] = useState(false)

  const filteredNotices = notices
    .filter((n) => (filter === 'all' ? true : n.priority === filter))
    .filter((n) => (starredOnly ? n.starred : true))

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-bold text-white mb-2">Notices & Announcements</h1>
        <p className="text-gray-400">Stay updated with important academic announcements</p>
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants}>
        <GlassCard>
          <div className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === 'all'
                      ? 'bg-gradient-vibrant text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  All
                </button>
                {(['high', 'medium', 'low'] as const).map((priority) => (
                  <button
                    key={priority}
                    onClick={() => setFilter(priority)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                      filter === priority
                        ? priorityColors[priority].badge
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStarredOnly(!starredOnly)}
                className={`ml-auto px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  starredOnly
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                <Star size={18} />
                {starredOnly ? 'Starred' : 'All'}
              </button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Notices List */}
      <motion.div variants={itemVariants} className="space-y-4">
        {filteredNotices.map((notice, index) => (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard
              gradient={
                notice.priority === 'high'
                  ? 'warm'
                  : notice.priority === 'medium'
                    ? 'neon'
                    : 'cool'
              }
              hover={true}
              glowColor={
                notice.priority === 'high'
                  ? 'yellow'
                  : notice.priority === 'medium'
                    ? 'pink'
                    : 'blue'
              }
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => setSelectedNotice(notice)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-lg flex-shrink-0 ${
                      priorityColors[notice.priority as 'high' | 'medium' | 'low'].bg
                    }`}
                  >
                    <Bell
                      className={priorityColors[notice.priority as 'high' | 'medium' | 'low'].text}
                      size={24}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">
                          {notice.title}
                        </h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded">
                            {notice.category}
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded capitalize font-semibold ${
                              priorityColors[notice.priority as 'high' | 'medium' | 'low'].badge
                            }`}
                          >
                            {notice.priority}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Star
                          size={20}
                          className={
                            notice.starred
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400'
                          }
                        />
                      </button>
                    </div>

                    <p className="text-gray-300 text-sm line-clamp-2">
                      {notice.body}
                    </p>
                    <p className="text-xs text-gray-500 mt-3">
                      {new Date(notice.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Detail Modal */}
      {selectedNotice && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedNotice(null)}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card-dark rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {selectedNotice.title}
                  </h2>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm bg-white/10 text-gray-300 px-3 py-1 rounded">
                      {selectedNotice.category}
                    </span>
                    <span
                      className={`text-sm px-3 py-1 rounded capitalize font-semibold ${
                        priorityColors[selectedNotice.priority as 'high' | 'medium' | 'low'].badge
                      }`}
                    >
                      {selectedNotice.priority} Priority
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                {selectedNotice.body}
              </p>

              <div className="border-t border-white/10 pt-6 flex items-center justify-between">
                <p className="text-sm text-gray-400">
                  {new Date(selectedNotice.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>

                <div className="flex gap-2">
                  <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                    <Star size={20} />
                  </button>
                  <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                    <Archive size={20} />
                  </button>
                  <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-gray-400 hover:text-red-400">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
