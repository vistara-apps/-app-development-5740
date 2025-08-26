import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { Navigate, Link } from 'react-router-dom'
import { Plus, Search, Filter, BookOpen, Play, FileText, Clock } from 'lucide-react'
import PaperUploader from '../components/PaperUploader'
import MethodologyViewer from '../components/MethodologyViewer'
import { Button } from '../components/ui/Button'
import { formatRelativeTime } from '../lib/utils'

const DashboardPage = () => {
  const { user, loading } = useAuth()
  const { papers } = useApp()
  const [showUploader, setShowUploader] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse-slow">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
          </div>
          <p className="text-text/70">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  const filteredPapers = papers.filter(paper => {
    const matchesSearch = paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paper.authors.some(author => author.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesFilter = filterStatus === 'all' || paper.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'analyzed': return <BookOpen className="w-4 h-4" />
      case 'simulating': return <Play className="w-4 h-4" />
      case 'completed': return <FileText className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'analyzed': return 'text-blue-600 bg-blue-50'
      case 'simulating': return 'text-yellow-600 bg-yellow-50'
      case 'completed': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const stats = {
    total: papers.length,
    analyzed: papers.filter(p => p.status === 'analyzed' || p.status === 'completed').length,
    completed: papers.filter(p => p.status === 'completed').length,
    thisMonth: papers.filter(p => {
      const paperDate = new Date(p.uploadDate)
      const now = new Date()
      return paperDate.getMonth() === now.getMonth() && 
             paperDate.getFullYear() === now.getFullYear()
    }).length
  }

  return (
    <div className="py-8">
      <div className="container">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">Research Dashboard</h1>
            <p className="text-text/70">Manage your physics paper analysis and simulations</p>
          </div>
          <Button onClick={() => setShowUploader(true)} size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Upload Paper
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text/60 text-sm">Total Papers</p>
                <p className="text-2xl font-bold text-text">{stats.total}</p>
              </div>
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
          </div>
          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text/60 text-sm">Analyzed</p>
                <p className="text-2xl font-bold text-text">{stats.analyzed}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text/60 text-sm">Simulations</p>
                <p className="text-2xl font-bold text-text">{stats.completed}</p>
              </div>
              <Play className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text/60 text-sm">This Month</p>
                <p className="text-2xl font-bold text-text">{stats.thisMonth}</p>
              </div>
              <Clock className="w-8 h-8 text-accent" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text/50" />
                <input
                  type="text"
                  placeholder="Search papers, authors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-text/50" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="all">All Status</option>
                <option value="analyzed">Analyzed</option>
                <option value="simulating">Simulating</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Papers Grid */}
        {filteredPapers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPapers.map((paper) => (
              <div key={paper.paperId} className="bg-surface rounded-lg shadow-card p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text mb-2 hover:text-primary transition-colors">
                      <Link to={`/paper/${paper.paperId}`}>
                        {paper.title}
                      </Link>
                    </h3>
                    <p className="text-text/60 text-sm mb-2">
                      by {paper.authors.join(', ')}
                    </p>
                    <p className="text-text/50 text-xs">
                      {formatRelativeTime(paper.uploadDate)}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(paper.status)}`}>
                    {getStatusIcon(paper.status)}
                    <span className="capitalize">{paper.status}</span>
                  </div>
                </div>

                {/* Quick Preview */}
                <div className="mb-4">
                  <MethodologyViewer paper={paper} variant="summary" />
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3">
                  <Button asChild variant="primary" size="sm">
                    <Link to={`/paper/${paper.paperId}`}>
                      View Analysis
                    </Link>
                  </Button>
                  {paper.status === 'analyzed' && (
                    <Button asChild variant="accent" size="sm">
                      <Link to={`/paper/${paper.paperId}?tab=simulation`}>
                        Run Simulation
                      </Link>
                    </Button>
                  )}
                  {paper.status === 'completed' && (
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/paper/${paper.paperId}?tab=report`}>
                        View Report
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-text/30 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-text mb-2">
              {papers.length === 0 ? 'No papers uploaded yet' : 'No papers match your search'}
            </h3>
            <p className="text-text/60 mb-6">
              {papers.length === 0 
                ? 'Upload your first physics research paper to get started with analysis and simulation.'
                : 'Try adjusting your search terms or filters to find what you\'re looking for.'
              }
            </p>
            {papers.length === 0 && (
              <Button onClick={() => setShowUploader(true)} size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Upload Your First Paper
              </Button>
            )}
          </div>
        )}

        {/* Upload Modal */}
        {showUploader && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-surface rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-text">Upload Research Paper</h2>
                  <button
                    onClick={() => setShowUploader(false)}
                    className="text-text/50 hover:text-text transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <PaperUploader 
                  onUploadComplete={() => setShowUploader(false)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage