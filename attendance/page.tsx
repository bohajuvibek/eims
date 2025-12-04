'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { GradientButton, OutlineButton } from '@/components/buttons'
import { ShimmerLoader } from '@/components/shimmer-loader'
import { Calendar, Check, X, AlertCircle, Download } from 'lucide-react'

const attendanceRecords = [
  {
    date: '2024-11-15',
    status: 'present',
    time: '09:00 AM',
    proxyFlag: false,
  },
  {
    date: '2024-11-14',
    status: 'present',
    time: '08:55 AM',
    proxyFlag: false,
  },
  {
    date: '2024-11-13',
    status: 'absent',
    time: '-',
    proxyFlag: false,
  },
  {
    date: '2024-11-12',
    status: 'present',
    time: '09:05 AM',
    proxyFlag: true,
  },
  {
    date: '2024-11-11',
    status: 'present',
    time: '08:50 AM',
    proxyFlag: false,
  },
  {
    date: '2024-11-10',
    status: 'present',
    time: '09:10 AM',
    proxyFlag: false,
  },
]

const monthlyStats = [
  { month: 'October', present: 20, absent: 2, percentage: 90.9 },
  { month: 'November', present: 18, absent: 1, percentage: 94.7 },
]

export default function AttendancePage() {
  const [filter, setFilter] = useState<'all' | 'present' | 'absent'>('all')

  const filteredRecords =
    filter === 'all' ? attendanceRecords : attendanceRecords.filter((r) => r.status === filter)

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
        <h1 className="text-4xl font-bold text-white mb-2">Attendance Tracker</h1>
        <p className="text-gray-400">Monitor and verify your attendance records</p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard gradient="warm" glowColor="yellow">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Present</p>
                <p className="text-3xl font-bold text-white">96%</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-lg">
                <Check className="text-green-400" size={24} />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard gradient="cool" glowColor="blue">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Absent</p>
                <p className="text-3xl font-bold text-white">2</p>
              </div>
              <div className="p-3 bg-red-500/20 rounded-lg">
                <X className="text-red-400" size={24} />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard gradient="neon" glowColor="pink">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Proxy Flags</p>
                <p className="text-3xl font-bold text-white">1</p>
              </div>
              <div className="p-3 bg-orange-500/20 rounded-lg">
                <AlertCircle className="text-orange-400" size={24} />
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Monthly Statistics */}
      <motion.div variants={itemVariants}>
        <GlassCard gradient="neon" glowColor="purple">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Monthly Overview</h2>
            <div className="space-y-4">
              {monthlyStats.map((stat, index) => (
                <div key={index} className="border border-white/10 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-white">{stat.month}</span>
                    <span className="text-sm text-gray-400">
                      {stat.present} Present • {stat.absent} Absent
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-vibrant h-2 rounded-full transition-all duration-300"
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                  <div className="text-right mt-2 text-sm text-green-400 font-semibold">
                    {stat.percentage}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Attendance Records */}
      <motion.div variants={itemVariants}>
        <GlassCard>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Attendance Records</h2>
              <GradientButton variant="warm" size="sm">
                <Download size={16} className="inline mr-2" />
                Export
              </GradientButton>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 mb-6">
              {(['all', 'present', 'absent'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                    filter === f
                      ? 'bg-gradient-vibrant text-white shadow-lg'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Records Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                      Proxy Detection
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-gray-400" />
                          {record.date}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-300">{record.time}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            record.status === 'present'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {record.proxyFlag ? (
                          <span className="flex items-center gap-2 text-orange-400 text-sm">
                            <AlertCircle size={16} />
                            Flagged
                          </span>
                        ) : (
                          <span className="flex items-center gap-2 text-green-400 text-sm">
                            <Check size={16} />
                            Clear
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
