import React, { useState, useEffect } from 'react'
import { useParams, useSearchParams, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { ArrowLeft, BookOpen, Play, FileText, Download } from 'lucide-react'
import MethodologyViewer from '../components/MethodologyViewer'
import SimulationConsole from '../components/SimulationConsole'
import ReportViewer from '../components/ReportViewer'
import { Button } from '../components/ui/Button'

const PaperAnalysisPage = () => {
  const { paperId } = useParams()
  const [searchParams] = useSearchParams()
  const { user, loading: authLoading } = useAuth()
  const { papers, simulationRuns } = useApp()
  const [activeTab, setActiveTab] = useState('analysis')
  
  const paper = papers.find(p => p.paperId === paperId)
  const paperRuns = simulationRuns.filter(run => run.paperId === paperId)
  const latestRun = paperRuns.length > 0 ? paperRuns[paperRuns.length - 1] : null

  useEffect(() => {
    // Check URL parameter for tab
    const tabParam = searchParams.get('tab')
    if (tabParam) {
      setActiveTab(tabParam)
      return
    }

    // Set active tab based on paper status
    if (paper) {
      if (paper.status === 'completed' && latestRun?.comparisonReport) {
        setActiveTab('report')
      } else if (paper.status === 'simulating' || paper.simulationCode) {
        setActiveTab('simulation')
      } else {
        setActiveTab('analysis')
      }
    }
  }, [paper, latestRun, searchParams])

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse-slow">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
          </div>
          <p className="text-text/70">Loading paper analysis...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  if (!paper) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-12 h-12 text-text/30 mx-auto mb-4" />
          <h2 className="text-xl font-medium text-text mb-2">Paper Not Found</h2>
          <p className="text-text/60 mb-6">The requested paper could not be found.</p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'analysis', label: 'Analysis', icon: BookOpen },
    { id: 'simulation', label: 'Simulation', icon: Play },
    { id: 'report', label: 'Report', icon: FileText, disabled: !latestRun?.comparisonReport }
  ]

  const downloadReport = () => {
    if (!latestRun?.comparisonReport) return
    
    const element = document.createElement('a')
    const file = new Blob([latestRun.comparisonReport], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `${paper.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_report.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={() => window.history.back()} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-text mb-2">{paper.title}</h1>
              <p className="text-text/70 mb-2">by {paper.authors.join(', ')}</p>
              <p className="text-text/50 text-sm">
                Uploaded {new Date(paper.uploadDate).toLocaleDateString()}
                {paper.url && (
                  <>
                    {' • '}
                    <a href={paper.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      View Original
                    </a>
                  </>
                )}
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                paper.status === 'completed' ? 'text-green-600 bg-green-50' :
                paper.status === 'simulating' ? 'text-yellow-600 bg-yellow-50' :
                paper.status === 'analyzed' ? 'text-blue-600 bg-blue-50' :
                'text-gray-600 bg-gray-50'
              }`}>
                {paper.status === 'completed' ? 'Completed' :
                 paper.status === 'simulating' ? 'Simulating' :
                 paper.status === 'analyzed' ? 'Analyzed' :
                 'Processing'}
              </div>
              
              {latestRun?.comparisonReport && (
                <Button onClick={downloadReport} variant="accent" size="md">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-border">
            <nav className="flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => !tab.disabled && setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-primary text-primary'
                        : tab.disabled
                        ? 'border-transparent text-text/30 cursor-not-allowed'
                        : 'border-transparent text-text/70 hover:text-text hover:border-border'
                    }`}
                    disabled={tab.disabled}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'analysis' && (
            <MethodologyViewer paper={paper} variant="detailed" />
          )}
          
          {activeTab === 'simulation' && (
            <SimulationConsole 
              paper={paper} 
              variant={latestRun?.runStatus === 'completed' ? 'completed' : 'running'} 
            />
          )}
          
          {activeTab === 'report' && latestRun && (
            <ReportViewer simulationRun={latestRun} variant="comparison" />
          )}
        </div>
      </div>
    </div>
  )
}

export default PaperAnalysisPage