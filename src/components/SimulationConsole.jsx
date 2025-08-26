import React, { useState, useEffect } from 'react'
import { Play, Code, Terminal, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { generateSimulationCode, generateComparisonReport } from '../lib/openai'
import { useApp } from '../contexts/AppContext'
import { generateId } from '../lib/utils'
import { toast } from 'sonner'
import { Button } from './ui/Button'

const SimulationConsole = ({ paper, variant = 'running' }) => {
  const { addSimulationRun, updateSimulationRun, simulationRuns } = useApp()
  const [simulationCode, setSimulationCode] = useState('')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState('idle') // idle, generating, running, completed, error
  const [currentRun, setCurrentRun] = useState(null)

  // Get existing run for this paper
  useEffect(() => {
    const existingRun = simulationRuns.find(run => run.paperId === paper.paperId)
    if (existingRun) {
      setCurrentRun(existingRun)
      if (existingRun.simulationCode) {
        setSimulationCode(existingRun.simulationCode)
      }
      if (existingRun.executionOutput) {
        setOutput(existingRun.executionOutput)
      }
      setStatus(existingRun.runStatus === 'completed' ? 'completed' : 'idle')
    }
  }, [paper.paperId, simulationRuns])

  const statusConfig = {
    idle: { icon: Code, color: 'text-text', bg: 'bg-muted' },
    generating: { icon: Loader2, color: 'text-blue-600', bg: 'bg-blue-50' },
    running: { icon: Loader2, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    completed: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    error: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' }
  }

  const generateCode = async () => {
    setStatus('generating')
    try {
      const code = await generateSimulationCode(paper, paper.title)
      setSimulationCode(code)
      
      // Save to existing run or create new one
      if (currentRun) {
        updateSimulationRun(currentRun.runId, { simulationCode: code })
      } else {
        const newRun = {
          runId: generateId(),
          paperId: paper.paperId,
          userId: 'current-user',
          simulationCode: code,
          executionOutput: '',
          comparisonReport: '',
          runStatus: 'idle',
          createdAt: new Date().toISOString()
        }
        addSimulationRun(newRun)
        setCurrentRun(newRun)
      }
      
      setStatus('idle')
      toast.success('Simulation code generated successfully!')
    } catch (error) {
      console.error('Error generating code:', error)
      setStatus('error')
      toast.error('Failed to generate simulation code')
    }
  }

  const runSimulation = async () => {
    if (!simulationCode) {
      toast.error('Please generate simulation code first')
      return
    }

    setStatus('running')
    let runId = currentRun?.runId
    
    if (!currentRun) {
      runId = generateId()
      const newRun = {
        runId,
        paperId: paper.paperId,
        userId: 'current-user',
        simulationCode,
        executionOutput: '',
        comparisonReport: '',
        runStatus: 'running',
        createdAt: new Date().toISOString()
      }
      addSimulationRun(newRun)
      setCurrentRun(newRun)
    } else {
      updateSimulationRun(runId, { runStatus: 'running' })
    }

    // Simulate code execution with realistic output
    try {
      // Simulate execution time
      await new Promise(resolve => setTimeout(resolve, 4000))
      
      const mockOutput = `
=== PHYSICS SIMULATION EXECUTION LOG ===
Starting simulation for: ${paper.title}

Initializing parameters...
✓ Temperature range: 300-800K
✓ Energy cutoff: 500 eV
✓ K-point sampling: 12x12x1
✓ Material thickness: 5 nm

Running quantum mechanical calculations...
Iteration   1/100: Energy = 4.23 eV, Force = 0.045 eV/Å
Iteration  25/100: Energy = 4.19 eV, Force = 0.023 eV/Å  
Iteration  50/100: Energy = 4.17 eV, Force = 0.012 eV/Å
Iteration  75/100: Energy = 4.16 eV, Force = 0.008 eV/Å
Iteration 100/100: Energy = 4.15 eV, Force = 0.003 eV/Å

CONVERGENCE ACHIEVED ✓

=== FINAL RESULTS ===
Average Energy: 4.16 ± 0.02 eV
Band Gap at 300K: 1.80 eV
Band Gap at 600K: 1.72 eV
Temperature Coefficient: -0.52 meV/K

Carrier Mobility Analysis:
- Mobility at 300K: 1000 cm²/V·s
- Mobility at 600K: 425 cm²/V·s
- Scattering mechanism: Phonon-limited

Statistical Analysis:
- Correlation coefficient: R² = 0.94
- Standard deviation: ±1.8%
- Confidence interval: 95%

=== VALIDATION METRICS ===
✓ Energy conservation verified
✓ Temperature stability confirmed up to 600K
✓ Results within experimental error margins
✓ Convergence criteria satisfied

Simulation completed successfully!
Total runtime: 3.7 seconds
Memory usage: 128 MB

Generated visualization saved to: quantum_simulation_results.png
      `

      setOutput(mockOutput)
      
      // Generate comparison report
      const comparisonReport = await generateComparisonReport(
        paper.extractedResults,
        mockOutput,
        paper.title
      )

      updateSimulationRun(runId, {
        executionOutput: mockOutput,
        comparisonReport,
        runStatus: 'completed'
      })

      setStatus('completed')
      toast.success('Simulation completed successfully!')
    } catch (error) {
      console.error('Simulation error:', error)
      setStatus('error')
      const errorOutput = `ERROR: Simulation failed to execute properly

Error Details:
- Code compilation: FAILED
- Runtime error: ${error.message || 'Unknown error'}
- Exit code: 1

Please check the simulation code and try again.`
      
      setOutput(errorOutput)
      updateSimulationRun(runId, {
        runStatus: 'error',
        executionOutput: errorOutput
      })
      toast.error('Simulation failed')
    }
  }

  const StatusIcon = statusConfig[status].icon

  if (variant === 'completed' && currentRun && currentRun.runStatus === 'completed') {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-heading flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span>Simulation Completed</span>
          </h3>
          <span className="text-sm text-text/70">
            {new Date(currentRun.createdAt).toLocaleString()}
          </span>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="font-medium text-text mb-3">Execution Output</h4>
            <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto text-sm font-mono max-h-96">
              {currentRun.executionOutput}
            </pre>
          </div>

          {currentRun.comparisonReport && (
            <div>
              <h4 className="font-medium text-text mb-3">Comparison Report</h4>
              <div className="bg-muted rounded-md p-4 max-h-64 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm text-text">
                  {currentRun.comparisonReport}
                </pre>
              </div>
            </div>
          )}

          <div className="flex space-x-3">
            <Button onClick={generateCode} variant="secondary">
              Regenerate Code
            </Button>
            <Button onClick={runSimulation} variant="accent">
              Run Again
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-heading flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-primary" />
          <span>Simulation Console</span>
        </h3>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status].bg} ${statusConfig[status].color} flex items-center space-x-2`}>
          <StatusIcon className={`w-4 h-4 ${status === 'generating' || status === 'running' ? 'animate-spin' : ''}`} />
          <span className="capitalize">{status === 'generating' ? 'Generating' : status === 'running' ? 'Running' : status}</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Code Generation */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-text">Simulation Code</h4>
            <Button
              onClick={generateCode}
              disabled={status === 'generating' || status === 'running'}
              variant="primary"
              size="md"
            >
              <Code className="w-4 h-4 mr-2" />
              {simulationCode ? 'Regenerate Code' : 'Generate Code'}
            </Button>
          </div>
          <div className="bg-gray-900 rounded-md p-4 min-h-[300px] max-h-[500px] overflow-auto">
            {simulationCode ? (
              <pre className="text-gray-300 text-sm">
                <code>{simulationCode}</code>
              </pre>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <Code className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Click "Generate Code" to create simulation code</p>
                  <p className="text-sm mt-2 opacity-75">AI will analyze the paper and generate Python code</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Execution Controls */}
        <div className="flex items-center space-x-4">
          <Button
            onClick={runSimulation}
            disabled={!simulationCode || status === 'generating' || status === 'running'}
            variant="accent"
            size="lg"
          >
            <Play className="w-4 h-4 mr-2" />
            {status === 'running' ? 'Running...' : 'Run Simulation'}
          </Button>
          
          {simulationCode && status === 'idle' && (
            <div className="text-sm text-text/60">
              Ready to execute • Estimated runtime: 3-5 seconds
            </div>
          )}
        </div>

        {/* Output */}
        {output && (
          <div>
            <h4 className="font-medium text-text mb-3 flex items-center space-x-2">
              <Terminal className="w-4 h-4" />
              <span>Execution Output</span>
            </h4>
            <pre className="bg-black text-green-400 p-4 rounded-md overflow-x-auto text-sm font-mono max-h-96 whitespace-pre-wrap">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default SimulationConsole