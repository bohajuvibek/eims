'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/glass-card'
import { GradientButton } from '@/components/buttons'
import { Download, Eye, Share2, Bookmark, FileText, Video, Music, Image as ImageIcon } from 'lucide-react'

const resources = [
  {
    id: 1,
    title: 'Linear Algebra Complete Guide',
    subject: 'Mathematics',
    type: 'pdf',
    size: '12.5 MB',
    uploadedDate: '2024-11-10',
    downloads: 245,
    views: 1200,
    bookmarked: true,
  },
  {
    id: 2,
    title: 'Physics Lab Experiments',
    subject: 'Physics',
    type: 'video',
    size: '450 MB',
    uploadedDate: '2024-11-08',
    downloads: 189,
    views: 890,
    bookmarked: false,
  },
  {
    id: 3,
    title: 'Chemistry Equations Reference',
    subject: 'Chemistry',
    type: 'pdf',
    size: '8.2 MB',
    uploadedDate: '2024-11-05',
    downloads: 567,
    views: 2300,
    bookmarked: true,
  },
  {
    id: 4,
    title: 'English Literature Notes',
    subject: 'English',
    type: 'document',
    size: '5.6 MB',
    uploadedDate: '2024-11-03',
    downloads: 123,
    views: 456,
    bookmarked: false,
  },
  {
    id: 5,
    title: 'Programming Fundamentals',
    subject: 'Computer Science',
    type: 'video',
    size: '520 MB',
    uploadedDate: '2024-10-31',
    downloads: 345,
    views: 1890,
    bookmarked: false,
  },
  {
    id: 6,
    title: 'Biology Study Materials',
    subject: 'Biology',
    type: 'pdf',
    size: '15.3 MB',
    uploadedDate: '2024-10-28',
    downloads: 456,
    views: 2100,
    bookmarked: true,
  },
]

const typeIcons = {
  pdf: <FileText size={20} className="text-red-400" />,
  video: <Video size={20} className="text-blue-400" />,
  audio: <Music size={20} className="text-purple-400" />,
  image: <ImageIcon size={20} className="text-pink-400" />,
  document: <FileText size={20} className="text-green-400" />,
}

const subjects = ['All Subjects', 'Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science', 'Biology']

export default function ResourcesPage() {
  const [selectedSubject, setSelectedSubject] = useState('All Subjects')
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarkFilter, setBookmarkFilter] = useState(false)

  const filteredResources = resources
    .filter((r) => (selectedSubject === 'All Subjects' ? true : r.subject === selectedSubject))
    .filter((r) => r.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter((r) => (bookmarkFilter ? r.bookmarked : true))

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
        <h1 className="text-4xl font-bold text-white mb-2">Learning Resources</h1>
        <p className="text-gray-400">Access study materials, lectures, and learning content</p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={itemVariants}>
        <GlassCard>
          <div className="p-6 space-y-4">
            {/* Search Bar */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/10 border border-white/20">
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
              />
            </div>

            {/* Subject Filter */}
            <div>
              <p className="text-sm text-gray-400 mb-3">Filter by Subject</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-7 gap-2">
                {subjects.map((subject) => (
                  <button
                    key={subject}
                    onClick={() => setSelectedSubject(subject)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedSubject === subject
                        ? 'bg-gradient-vibrant text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            {/* Bookmarks Filter */}
            <button
              onClick={() => setBookmarkFilter(!bookmarkFilter)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                bookmarkFilter
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <Bookmark size={18} />
              {bookmarkFilter ? 'Bookmarked Only' : 'Show All'}
            </button>
          </div>
        </GlassCard>
      </motion.div>

      {/* Resources Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map((resource, index) => (
          <motion.div
            key={resource.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard
              gradient={resource.type === 'pdf' ? 'warm' : resource.type === 'video' ? 'cool' : 'neon'}
              glowColor={resource.type === 'pdf' ? 'yellow' : resource.type === 'video' ? 'blue' : 'pink'}
              hover={true}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    {typeIcons[resource.type as keyof typeof typeIcons]}
                  </div>
                  <button
                    className={`p-2 hover:bg-white/10 rounded-lg transition-all ${
                      resource.bookmarked ? 'text-yellow-400' : 'text-gray-400'
                    }`}
                  >
                    <Bookmark size={20} fill={resource.bookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">{resource.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{resource.subject}</p>

                <div className="flex items-center justify-between text-xs text-gray-400 mb-4 p-3 bg-white/5 rounded-lg">
                  <span>{resource.size}</span>
                  <span>{new Date(resource.uploadedDate).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center justify-between mb-4 text-sm text-gray-300">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Eye size={16} />
                      {resource.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Download size={16} />
                      {resource.downloads}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <GradientButton variant="vibrant" size="sm" className="flex-1">
                    <Download size={16} className="inline mr-1" />
                    Download
                  </GradientButton>
                  <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-gray-300 font-medium">
                    <Share2 size={16} />
                    Share
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {filteredResources.length === 0 && (
        <motion.div variants={itemVariants}>
          <GlassCard>
            <div className="p-12 text-center">
              <p className="text-gray-400 text-lg">No resources found</p>
              <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </motion.div>
  )
}
