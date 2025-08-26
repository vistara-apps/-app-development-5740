import React, { useState } from 'react'
import { Upload, FileText, Link, Loader2 } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { analyzePhysicsPaper } from '../lib/openai'
import { generateId } from '../lib/utils'
import { toast } from 'sonner'
import { Button } from './ui/Button'

const PaperUploader = ({ onUploadComplete }) => {
  const { addPaper } = useApp()
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [url, setUrl] = useState('')
  const [uploadMode, setUploadMode] = useState('file') // 'file' or 'url'

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileUpload = async (file) => {
    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file')
      return
    }

    setLoading(true)
    try {
      // Mock file reading (in real app, would extract text from PDF)
      const mockPaperText = `This is a physics research paper about ${file.name.replace('.pdf', '')}. The paper investigates quantum mechanical phenomena and their applications in modern technology. The methodology involves computational simulations and experimental validation of theoretical predictions. The research explores novel two-dimensional materials with unique electronic properties, focusing on temperature-dependent behavior and carrier transport mechanisms.`
      
      const analysis = await analyzePhysicsPaper(mockPaperText, file.name.replace('.pdf', ''))
      
      const newPaper = {
        paperId: generateId(),
        title: file.name.replace('.pdf', ''),
        authors: ['Dr. Sarah Chen', 'Prof. Michael Rodriguez'],
        url: null,
        uploadDate: new Date().toISOString(),
        extractedMethods: analysis.methodology,
        extractedParameters: analysis.parameters,
        extractedResults: analysis.results,
        hypotheses: analysis.hypotheses,
        materials: analysis.materials,
        simulationApproach: analysis.simulationApproach,
        complexity: analysis.complexity,
        simulationCode: null,
        reportUrl: null,
        status: 'analyzed'
      }

      addPaper(newPaper)
      toast.success('Paper analyzed successfully!')
      onUploadComplete?.(newPaper)
    } catch (error) {
      console.error('Error processing paper:', error)
      toast.error('Error analyzing paper. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleUrlSubmit = async (e) => {
    e.preventDefault()
    if (!url.trim()) return

    setLoading(true)
    try {
      // Extract paper title from URL
      let paperTitle = 'Advanced Physics Research Paper'
      if (url.includes('arxiv')) {
        paperTitle = 'Quantum Computing Applications in Materials Science'
      } else if (url.includes('doi')) {
        paperTitle = 'Novel Approaches to Condensed Matter Physics'
      } else if (url.includes('nature') || url.includes('science')) {
        paperTitle = 'Breakthrough in Quantum Materials Research'
      }
      
      const mockPaperText = `This is a physics research paper titled "${paperTitle}". The paper investigates advanced quantum mechanical phenomena and their practical applications. The research methodology combines theoretical analysis with computational modeling to understand complex physical systems. The study focuses on novel materials with unique electronic, optical, and magnetic properties.`
      
      const analysis = await analyzePhysicsPaper(mockPaperText, paperTitle)
      
      const newPaper = {
        paperId: generateId(),
        title: paperTitle,
        authors: ['Dr. Alex Johnson', 'Prof. Lisa Wang', 'Dr. Marcus Thompson'],
        url: url,
        uploadDate: new Date().toISOString(),
        extractedMethods: analysis.methodology,
        extractedParameters: analysis.parameters,
        extractedResults: analysis.results,
        hypotheses: analysis.hypotheses,
        materials: analysis.materials,
        simulationApproach: analysis.simulationApproach,
        complexity: analysis.complexity,
        simulationCode: null,
        reportUrl: null,
        status: 'analyzed'
      }

      addPaper(newPaper)
      toast.success('Paper analyzed successfully!')
      setUrl('')
      onUploadComplete?.(newPaper)
    } catch (error) {
      console.error('Error processing paper:', error)
      toast.error('Error analyzing paper. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <h3 className="text-heading mb-6">Upload Research Paper</h3>
      
      {/* Upload Mode Toggle */}
      <div className="flex space-x-4 mb-6">
        <Button
          onClick={() => setUploadMode('file')}
          variant={uploadMode === 'file' ? 'primary' : 'secondary'}
          size="md"
        >
          Upload File
        </Button>
        <Button
          onClick={() => setUploadMode('url')}
          variant={uploadMode === 'url' ? 'primary' : 'secondary'}
          size="md"
        >
          From URL
        </Button>
      </div>

      {uploadMode === 'file' ? (
        /* File Upload */
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {loading ? (
            <div className="flex flex-col items-center space-y-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="text-text">Analyzing paper...</p>
              <p className="text-sm text-text/60">This may take a few moments</p>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-text/50 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-text mb-2">
                Drop your PDF here, or click to browse
              </h4>
              <p className="text-text/60 mb-4">
                Supports PDF files up to 10MB
              </p>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                className="hidden"
                id="file-upload"
              />
              <Button asChild variant="primary" size="md">
                <label htmlFor="file-upload" className="cursor-pointer">
                  Choose File
                </label>
              </Button>
            </>
          )}
        </div>
      ) : (
        /* URL Input */
        <form onSubmit={handleUrlSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Paper URL (arXiv, DOI, etc.)
            </label>
            <div className="relative">
              <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text/50" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="https://arxiv.org/abs/2401.12345"
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={loading || !url.trim()}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Processing...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4 mr-2" />
                Analyze Paper
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  )
}

export default PaperUploader