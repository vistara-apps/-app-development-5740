import React from 'react'
import { BookOpen, Beaker, Target, Layers } from 'lucide-react'

const MethodologyViewer = ({ paper, variant = 'detailed' }) => {
  if (!paper) return null

  const complexityColors = {
    low: 'text-green-600 bg-green-50',
    medium: 'text-yellow-600 bg-yellow-50',
    high: 'text-red-600 bg-red-50'
  }

  if (variant === 'summary') {
    return (
      <div className="bg-surface rounded-lg shadow-card p-4">
        <h4 className="font-medium text-text mb-2">Quick Overview</h4>
        <div className="space-y-2 text-sm">
          <p><span className="font-medium">Approach:</span> {paper.simulationApproach}</p>
          <p>
            <span className="font-medium">Complexity:</span>
            <span className={`ml-2 px-2 py-1 rounded-full text-xs ${complexityColors[paper.complexity]}`}>
              {paper.complexity}
            </span>
          </p>
          <p><span className="font-medium">Parameters:</span> {paper.extractedParameters?.length || 0} identified</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <h3 className="text-heading mb-6 flex items-center space-x-2">
        <BookOpen className="w-5 h-5 text-primary" />
        <span>Methodology Analysis</span>
      </h3>

      <div className="grid gap-6">
        {/* Main Methodology */}
        <section>
          <h4 className="font-semibold text-text mb-3 flex items-center space-x-2">
            <Beaker className="w-4 h-4 text-accent" />
            <span>Experimental Methodology</span>
          </h4>
          <div className="bg-muted rounded-md p-4">
            <p className="text-text leading-relaxed">{paper.extractedMethods}</p>
          </div>
        </section>

        {/* Hypotheses */}
        <section>
          <h4 className="font-semibold text-text mb-3 flex items-center space-x-2">
            <Target className="w-4 h-4 text-accent" />
            <span>Research Hypotheses</span>
          </h4>
          <ul className="space-y-2">
            {paper.hypotheses?.map((hypothesis, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="w-5 h-5 bg-primary/20 text-primary rounded-full text-xs flex items-center justify-center mt-0.5 font-medium">
                  {index + 1}
                </span>
                <span className="text-text">{hypothesis}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Parameters */}
        <section>
          <h4 className="font-semibold text-text mb-3 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-accent" />
            <span>Key Parameters</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {paper.extractedParameters?.map((parameter, index) => (
              <div key={index} className="bg-muted rounded-md px-3 py-2">
                <span className="text-text text-sm">{parameter}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Materials & Systems */}
        {paper.materials && (
          <section>
            <h4 className="font-semibold text-text mb-3">Materials & Systems</h4>
            <div className="flex flex-wrap gap-2">
              {paper.materials.map((material, index) => (
                <span key={index} className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">
                  {material}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Simulation Approach */}
        <section>
          <h4 className="font-semibold text-text mb-3">Simulation Approach</h4>
          <div className="bg-primary/10 border-l-4 border-primary rounded-md p-4">
            <p className="text-text">{paper.simulationApproach}</p>
            <div className="mt-3 flex items-center space-x-2">
              <span className="text-sm text-text/70">Complexity Level:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${complexityColors[paper.complexity]}`}>
                {paper.complexity?.toUpperCase()}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default MethodologyViewer