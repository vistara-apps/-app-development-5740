import React from 'react'
import { Microscope } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Microscope className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-text">SciReplicate</span>
            </div>
            <p className="text-sm text-text/70">
              Turn groundbreaking physics papers into reproducible simulations and actionable data.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-text mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-text/70">
              <li>Literature Analysis</li>
              <li>Simulation Engine</li>
              <li>Report Generation</li>
              <li>API Access</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-text mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-text/70">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Press</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-text mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-text/70">
              <li>Documentation</li>
              <li>Help Center</li>
              <li>Contact</li>
              <li>Status</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-text/70">
          <p>&copy; 2024 SciReplicate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer