'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { GradientButton } from '@/components/buttons'
import { ShimmerLoader } from '@/components/shimmer-loader'
import {
  BarChart3,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Users,
  BookOpen,
  Clock,
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

// Sample data
const performanceData = [
  { month: 'Jan', marks: 85, attendance: 92 },
  { month: 'Feb', marks: 88, attendance: 95 },
  { month: 'Mar', marks: 82, attendance: 88 },
  { month: 'Apr', marks: 90, attendance: 96 },
  { month: 'May', marks: 92, attendance: 94 },
  { month: 'Jun', marks: 95, attendance: 98 },
]

const attendanceData = [
  { date: '10-27', present: 1, absent: 0 },
  { date: '10-28', present: 1, absent: 0 },
  { date: '10-29', present: 1, absent: 0 },
  { date: '10-30', present: 0, absent: 1 },
  { date: '10-31', present: 1, absent: 0 },
  { date: '11-01', present: 1, absent: 0 },
]

const stats = [
  {
    label: 'Attendance',
    value: '96%',
    change: '+2.5%',
    icon: Calendar,
    gradient: 'warm',
    color: 'bg-orange-500/20',
  },
  {
    label: 'Avg Marks',
    value: '8.6/10',
    change: '+0.5',
    icon: BarChart3,
    gradient: 'cool',
    color: 'bg-blue-500/20',
  },
  {
    label: 'Classes Attended',
    value: '48/50',
    change: '96%',
    icon: Users,
    gradient: 'neon',
    color: 'bg-pink-500/20',
  },
  {
    label: 'Pending Tasks',
    value: '3',
    change: '3 assignments',
    icon: BookOpen,
    gradient: 'vibrant',
    color: 'bg-purple-500/20',
  },
]

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleProxyCheck = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => setIsLoading(false), 2000)
  }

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
      {/* Welcome Section */}
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome Back!</h1>
        <p className="text-gray-400">Here's your academic performance overview</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <GlassCard
              key={stat.label}
              gradient={stat.gradient as any}
              glowColor={stat.gradient === 'warm' ? 'yellow' : stat.gradient === 'cool' ? 'blue' : 'purple'}
              delay={index * 0.1}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <span className="text-xs font-semibold text-green-400">{stat.change}</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-1">{stat.label}</h3>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </GlassCard>
          )
        })}
      </motion.div>

      {/* Charts Section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <GlassCard gradient="neon" glowColor="purple">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Performance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorMarks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B4FFF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8B4FFF" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(139, 79, 255, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="marks"
                  stroke="#8B4FFF"
                  fillOpacity={1}
                  fill="url(#colorMarks)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Attendance Chart */}
        <GlassCard gradient="cool" glowColor="blue">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Weekly Attendance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(9, 116, 255, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="present" stackId="a" fill="#10b981" />
                <Bar dataKey="absent" stackId="a" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <GlassCard gradient="warm" glowColor="yellow">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="text-yellow-400" size={24} />
              <h2 className="text-xl font-bold text-white">Latest Announcements</h2>
            </div>
            <div className="space-y-3">
              {[
                'Mid-term exams start on 15th December',
                'Assignment submission deadline extended to 10th',
                'New online resources uploaded for Mathematics',
              ].map((announcement, index) => (
                <div key={index} className="flex gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                  <CheckCircle2 size={20} className="text-yellow-400 flex-shrink-0" />
                  <p className="text-sm text-gray-300">{announcement}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Recent Activity */}
        <GlassCard gradient="vibrant" glowColor="purple">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="text-purple-400" size={24} />
              <h2 className="text-xl font-bold text-white">Recent Activity</h2>
            </div>
            <div className="space-y-3">
              {[
                { time: '2 hours ago', action: 'Marks updated for Mathematics' },
                { time: '5 hours ago', action: 'Attendance marked present' },
                { time: '1 day ago', action: 'New resource uploaded' },
              ].map((activity, index) => (
                <div key={index} className="flex gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex flex-col">
                    <p className="text-sm text-gray-300">{activity.action}</p>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Proxy Detection Section */}
      <motion.div variants={itemVariants}>
        <GlassCard gradient="cool" glowColor="blue">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-2">Attendance Verification</h2>
            <p className="text-gray-400 text-sm mb-4">
              Our advanced proxy detection system monitors your attendance with device and IP validation
            </p>
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 text-green-400 mb-2">
                <CheckCircle2 size={20} />
                <span className="font-semibold">Proxy Detection Status: Clear</span>
              </div>
              <p className="text-sm text-gray-300">No suspicious attendance patterns detected in the last 30 days</p>
            </div>
            <GradientButton onClick={handleProxyCheck} variant="cool" size="md">
              {isLoading ? 'Checking...' : 'Check Status'}
            </GradientButton>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
