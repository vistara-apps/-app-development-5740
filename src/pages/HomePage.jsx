import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ArrowRight, Microscope, Cpu, FileText, BarChart3, Users, Zap, Shield } from 'lucide-react'
import { Button } from '../components/ui/Button'

const HomePage = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: Microscope,
      title: 'Automated Literature Mapping',
      description: 'AI extracts key methodologies, parameters, and results from physics research papers automatically.'
    },
    {
      icon: Cpu,
      title: 'AI-Powered Simulation Setup',
      description: 'Translates research methodologies into executable simulation code with scientific libraries.'
    },
    {
      icon: FileText,
      title: 'Automated Results Reporting',
      description: 'Generates detailed technical reports comparing simulated outcomes with original research findings.'
    },
    {
      icon: BarChart3,
      title: 'Statistical Analysis',
      description: 'Comprehensive statistical comparisons and validation metrics for research replication.'
    }
  ]

  const benefits = [
    {
      icon: Users,
      title: 'For Researchers',
      description: 'Save weeks of manual analysis time and accelerate your research workflow.'
    },
    {
      icon: Zap,
      title: 'For Institutions',
      description: 'Improve research reproducibility and validation across your organization.'
    },
    {
      icon: Shield,
      title: 'For Publishers',
      description: 'Enhance peer review process with automated validation and verification.'
    }
  ]

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="container text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-text mb-6">
              Turn Physics Papers into
              <span className="text-primary"> Reproducible Simulations</span>
            </h1>
            <p className="text-xl text-text/70 mb-8 leading-relaxed">
              SciReplicate uses AI to extract methodologies from research papers, 
              generate simulation code, and validate results through automated comparison analysis.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button asChild size="lg">
                <Link to={user ? "/dashboard" : "/pricing"}>
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/pricing">
                  View Pricing
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-surface">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">Powerful AI-Driven Features</h2>
            <p className="text-lg text-text/70 max-w-2xl mx-auto">
              Our platform automates the entire research replication workflow, from paper analysis to simulation validation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-bg rounded-lg p-6 shadow-card">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-primary/20 rounded-lg p-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-text">{feature.title}</h3>
                  </div>
                  <p className="text-text/70 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">Who Benefits from SciReplicate?</h2>
            <p className="text-lg text-text/70 max-w-2xl mx-auto">
              Our platform serves researchers, institutions, and publishers seeking to improve research reproducibility.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-text mb-3">{benefit.title}</h3>
                  <p className="text-text/70">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text mb-6">See SciReplicate in Action</h2>
            <p className="text-lg text-text/70 mb-8">
              Upload a physics research paper and watch as our AI extracts methodologies, 
              generates simulation code, and produces validation reports in minutes.
            </p>
            <div className="bg-surface rounded-lg p-8 shadow-card">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Microscope className="w-16 h-16 text-text/30 mx-auto mb-4" />
                  <p className="text-text/50">Interactive Demo Available After Sign Up</p>
                  <Button asChild className="mt-4">
                    <Link to={user ? "/dashboard" : "/pricing"}>
                      Try Demo
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text mb-6">
              Ready to Accelerate Your Research?
            </h2>
            <p className="text-lg text-text/70 mb-8">
              Join researchers worldwide who are using SciReplicate to validate and reproduce 
              scientific findings with unprecedented efficiency.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button asChild size="lg">
                <Link to={user ? "/dashboard" : "/pricing"}>
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="link">
                <Link to="/pricing">
                  Learn more about pricing →
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage