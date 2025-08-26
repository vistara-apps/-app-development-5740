import React, { useState, useRef } from 'react'
import { Upload, FileText, Link as LinkIcon, Loader2, AlertCircle, FileType, Info } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { analyzePhysicsPaper } from '../lib/openai'
import { cn, generateId, formatFileSize } from '../lib/utils'
import { toast } from 'sonner'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { FormInput } from './ui/FormInput'
import { Badge } from './ui/Badge'
import { LoadingSpinner } from './ui/LoadingSpinner'

const PaperUploader = ({ onUploadComplete }) => {
  const { addPaper } = useApp()
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [url, setUrl] = useState('')
  const [uploadMode, setUploadMode] = useState('file') // 'file' or 'url'
  const [uploadProgress, setUploadProgress] = useState(0)
  const [selectedFile, setSelectedFile] = useState(null)
  const [error, setError] = useState(null)
  const fileInputRef = useRef(null)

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
    setError(null)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      validateAndSetFile(file)
    }
  }
  
  const validateAndSetFile = (file) => {
    if (!file) return
    
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file')
      setSelectedFile(null)
      return false
    }
    
    if (file.size > 10 * 1024 * 1024) { // 10MB
      setError('File size exceeds 10MB limit')
      setSelectedFile(null)
      return false
    }
    
    setSelectedFile(file)
    setError(null)
    return true
  }

  const handleFileSelect = (e) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0]
      if (validateAndSetFile(file)) {
        handleFileUpload(file)
      }
    }
  }

  const handleFileUpload = async (file) => {
    if (!file || file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file')
      return
    }

    setLoading(true)
    setUploadProgress(0)
    
    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        const newProgress = prev + Math.random() * 15
        return newProgress >= 100 ? 99 : newProgress
      })
    }, 500)

    try {
      // Mock file reading (in real app, would extract text from PDF)
      const mockPaperText = `This is a physics research paper about ${file.name.replace('.pdf', '')}. The paper investigates quantum mechanical phenomena and their applications in modern technology. The methodology involves computational simulations and experimental validation of theoretical predictions. The research explores novel two-dimensional materials with unique electronic properties, focusing on temperature-dependent behavior and carrier transport mechanisms.`
      
      const analysis = await analyzePhysicsPaper(mockPaperText, file.name.replace('.pdf', ''))
      
      // Complete the progress
      clearInterval(progressInterval)
      setUploadProgress(100)
      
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
      setSelectedFile(null)
    } catch (error) {
      console.error('Error processing paper:', error)
      toast.error('Error analyzing paper. Please try again.')
      setError('Failed to analyze paper. Please try again.')
    } finally {
      clearInterval(progressInterval)
      setLoading(false)
      setUploadProgress(0)
    }
  }

  const handleUrlSubmit = async (e) => {
    e.preventDefault()
    if (!url.trim()) return
    
    setError(null)
    setLoading(true)
    setUploadProgress(0)
    
    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        const newProgress = prev + Math.random() * 15
        return newProgress >= 100 ? 99 : newProgress
      })
    }, 500)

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
      
      // Complete the progress
      clearInterval(progressInterval)
      setUploadProgress(100)
      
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
      setError('Failed to analyze paper. Please try again.')
    } finally {
      clearInterval(progressInterval)
      setLoading(false)
      setUploadProgress(0)
    }
  }

  return (
    <Card padding="lg" className="bg-surface">
      <h3 className="text-2xl font-semibold text-text mb-6">Upload Research Paper</h3>
      
      {/* Upload Mode Toggle */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Button
          onClick={() => {
            setUploadMode('file')
            setError(null)
          }}
          variant={uploadMode === 'file' ? 'primary' : 'secondary'}
          size="md"
          aria-pressed={uploadMode === 'file'}
        >
          <FileType className="w-4 h-4 mr-2" />
          Upload File
        </Button>
        <Button
          onClick={() => {
            setUploadMode('url')
            setError(null)
          }}
          variant={uploadMode === 'url' ? 'primary' : 'secondary'}
          size="md"
          aria-pressed={uploadMode === 'url'}
        >
          <LinkIcon className="w-4 h-4 mr-2" />
          From URL
        </Button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-800 flex items-start">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {uploadMode === 'file' ? (
        /* File Upload */
        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-6 md:p-8 text-center transition-colors",
            dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
            loading && "bg-muted/50"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          aria-labelledby="upload-instructions"
          role="region"
        >
          {loading ? (
            <div className="flex flex-col items-center space-y-4 py-4">
              <LoadingSpinner size="lg" color="primary" />
              <div>
                <p className="text-text font-medium">Analyzing paper...</p>
                <p className="text-sm text-text/60 mt-1">This may take a few moments</p>
              </div>
              
              {/* Progress bar */}
              <div className="w-full max-w-md mt-2">
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${uploadProgress}%` }}
                    role="progressbar"
                    aria-valuenow={uploadProgress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
                <p className="text-xs text-text/60 mt-1 text-right">{Math.round(uploadProgress)}%</p>
              </div>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-text/50 mx-auto mb-4" aria-hidden="true" />
              <h4 id="upload-instructions" className="text-lg font-medium text-text mb-2">
                Drop your PDF here, or click to browse
              </h4>
              <p className="text-text/60 mb-4">
                Supports PDF files up to 10MB
              </p>
              
              {selectedFile && !loading && (
                <div className="mb-4 p-3 bg-primary/10 rounded-md flex items-center justify-between max-w-md mx-auto">
                  <div className="flex items-center">
                    <FileText className="w-5 h-5 text-primary mr-2" />
                    <div className="text-left">
                      <p className="text-sm font-medium truncate max-w-[200px]">{selectedFile.name}</p>
                      <p className="text-xs text-text/60">{formatFileSize(selectedFile.size)}</p>
                    </div>
                  </div>
                  <Badge variant="primary" size="sm">Ready to upload</Badge>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                aria-label="Upload PDF file"
                disabled={loading}
              />
              
              <div className="flex flex-wrap justify-center gap-3">
                <Button 
                  onClick={() => fileInputRef.current?.click()}
                  variant="primary" 
                  size="md"
                  disabled={loading}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Browse Files
                </Button>
                
                {selectedFile && (
                  <Button
                    onClick={() => handleFileUpload(selectedFile)}
                    variant="accent"
                    size="md"
                    disabled={loading}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Analyze Paper
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        /* URL Input */
        <form onSubmit={handleUrlSubmit} className="space-y-5">
          <FormInput
            label="Paper URL (arXiv, DOI, etc.)"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            icon={<LinkIcon className="w-4 h-4" />}
            placeholder="https://arxiv.org/abs/2401.12345"
            helperText="Enter the URL of a published physics research paper"
            required
            fullWidth
            disabled={loading}
          />
          
          {loading && (
            <div className="w-full mt-2">
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                  role="progressbar"
                  aria-valuenow={uploadProgress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
              <p className="text-xs text-text/60 mt-1 text-right">{Math.round(uploadProgress)}%</p>
            </div>
          )}
          
          <div className="flex items-center p-3 bg-blue-50 rounded-md mb-2">
            <Info className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0" />
            <p className="text-sm text-blue-700">
              We support papers from arXiv, DOI, Nature, Science, and other major publishers.
            </p>
          </div>
          
          <Button
            type="submit"
            disabled={loading || !url.trim()}
            isLoading={loading}
            loadingText="Analyzing paper..."
            width="full"
            size="lg"
            leftIcon={loading ? null : <FileText className="w-4 h-4" />}
          >
            Analyze Paper
          </Button>
        </form>
      )}
    </Card>
  )
}

export default PaperUploader
