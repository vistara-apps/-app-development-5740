import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext({})

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [papers, setPapers] = useState([])
  const [currentPaper, setCurrentPaper] = useState(null)
  const [simulationRuns, setSimulationRuns] = useState([])

  // Load demo data
  useEffect(() => {
    const savedPapers = localStorage.getItem('demo-papers')
    const savedRuns = localStorage.getItem('demo-simulation-runs')
    
    if (savedPapers) {
      setPapers(JSON.parse(savedPapers))
    }
    if (savedRuns) {
      setSimulationRuns(JSON.parse(savedRuns))
    }
  }, [])

  // Save to localStorage when data changes
  useEffect(() => {
    if (papers.length > 0) {
      localStorage.setItem('demo-papers', JSON.stringify(papers))
    }
  }, [papers])

  useEffect(() => {
    if (simulationRuns.length > 0) {
      localStorage.setItem('demo-simulation-runs', JSON.stringify(simulationRuns))
    }
  }, [simulationRuns])

  const addPaper = (paper) => {
    setPapers(prev => [...prev, paper])
  }

  const updatePaper = (paperId, updates) => {
    setPapers(prev => 
      prev.map(paper => 
        paper.paperId === paperId ? { ...paper, ...updates } : paper
      )
    )
  }

  const addSimulationRun = (run) => {
    setSimulationRuns(prev => [...prev, run])
  }

  const updateSimulationRun = (runId, updates) => {
    setSimulationRuns(prev =>
      prev.map(run =>
        run.runId === runId ? { ...run, ...updates } : run
      )
    )
  }

  const value = {
    papers,
    setPapers,
    currentPaper,
    setCurrentPaper,
    simulationRuns,
    setSimulationRuns,
    addPaper,
    updatePaper,
    addSimulationRun,
    updateSimulationRun,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}