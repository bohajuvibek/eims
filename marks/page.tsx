'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { GradientButton } from '@/components/buttons'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, Award, Target } from 'lucide-react'

const marksData = [
  { subject: 'Mathematics', obtained: 92, total: 100, grade: 'A+' },
  { subject: 'Physics', obtained: 85, total: 100, grade: 'A' },
  { subject: 'Chemistry', obtained: 88, total: 100, grade: 'A' },
  { subject: 'English', obtained: 80, total: 100, grade: 'B+' },
  { subject: 'Computer Science', obtained: 95, total: 100, grade: 'A+' },
  { subject: 'Biology', obtained: 82, total: 100, grade: 'B+' },
]

const performanceTrend = [
  { semester: 'Sem 1', avg: 78, trend: 'up' },
  { semester: 'Sem 2', avg: 82, trend: 'up' },
  { semester: 'Sem 3', avg: 85, trend: 'up' },
  { semester: 'Sem 4', avg: 88, trend: 'up' },
  { semester: 'Sem 5', avg: 91, trend: 'up' },
]

const subjectProgress = [
  { name: 'Mathematics', progress: 92, target: 85 },
  { name: 'Physics', progress: 85, target: 80 },
  { name: 'Chemistry', progress: 88, target: 80 },
  { name: 'CS', progress: 95, target: 85 },
  { name: 'English', progress: 80, target: 75 },
  { name: 'Biology', progress: 82, target: 80 },
]

export default function MarksPage() {
  const [selectedSemester, setSelectedSemester] = useState('all')

  const overallAverage = Math.round(marksData.reduce((sum, m) => sum + m.obtained, 0) / marksData.length)
  const distinctions = marksData.filter((m) => m.grade === 'A+').length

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
        <h1 className="text-4xl font-bold text-white mb-2">Marks & Performance</h1>
        <p className="text-gray-400">Track your academic progress across subjects</p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard gradient="warm" glowColor="yellow">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Overall Average</p>
                <p className="text-3xl font-bold text-white">{overallAverage}%</p>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <TrendingUp className="text-yellow-400" size={24} />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard gradient="vibrant" glowColor="purple">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Distinctions (A+)</p>
                <p className="text-3xl font-bold text-white">{distinctions}/{marksData.length}</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <Award className="text-purple-400" size={24} />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard gradient="cool" glowColor="blue">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Target Achievement</p>
                <p className="text-3xl font-bold text-white">95%</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Target className="text-blue-400" size={24} />
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Performance Trend Chart */}
      <motion.div variants={itemVariants}>
        <GlassCard gradient="neon" glowColor="purple">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Performance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceTrend}>
                <defs>
                  <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B4FFF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8B4FFF" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="semester" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(139, 79, 255, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="#8B4FFF"
                  dot={{ fill: '#8B4FFF', r: 5 }}
                  activeDot={{ r: 7 }}
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      {/* Subject Progress vs Target */}
      <motion.div variants={itemVariants}>
        <GlassCard gradient="cool" glowColor="blue">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Subject Progress vs Target</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(9, 116, 255, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="progress" fill="#0974FF" />
                <Bar dataKey="target" fill="rgba(9, 116, 255, 0.4)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      {/* Detailed Marks Table */}
      <motion.div variants={itemVariants}>
        <GlassCard>
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-6">Subject Wise Marks</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Subject</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-400">Obtained</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-400">Total</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-400">Percentage</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-400">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {marksData.map((mark, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4 text-white font-semibold">{mark.subject}</td>
                      <td className="py-4 px-4 text-center text-gray-300">{mark.obtained}</td>
                      <td className="py-4 px-4 text-center text-gray-300">{mark.total}</td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-32 bg-white/10 rounded-full h-2">
                            <div
                              className="bg-gradient-vibrant h-2 rounded-full transition-all duration-300"
                              style={{ width: `${mark.obtained}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-white w-12 text-right">
                            {mark.obtained}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            mark.grade.startsWith('A')
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}
                        >
                          {mark.grade}
                        </span>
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
