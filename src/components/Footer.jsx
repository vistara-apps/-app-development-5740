import React from 'react'
import { Link } from 'react-router-dom'
import { Microscope, Mail, Twitter, Github, Linkedin } from 'lucide-react'
import { cn } from '../lib/utils'

const FooterLink = ({ href, children, className, external = false, ...props }) => {
  const linkProps = external ? { 
    href, 
    target: "_blank", 
    rel: "noopener noreferrer" 
  } : {};
  
  return external ? (
    <a 
      className={cn(
        "text-sm text-text/70 hover:text-primary transition-colors",
        className
      )}
      {...linkProps}
      {...props}
    >
      {children}
    </a>
  ) : (
    <Link
      to={href}
      className={cn(
        "text-sm text-text/70 hover:text-primary transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
};

const FooterHeading = ({ children, className, ...props }) => (
  <h3 
    className={cn("font-semibold text-text mb-4", className)} 
    {...props}
  >
    {children}
  </h3>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-surface border-t border-border" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2" aria-label="SciReplicate Home">
              <Microscope className="w-6 h-6 text-primary" aria-hidden="true" />
              <span className="text-lg font-bold text-text">SciReplicate</span>
            </Link>
            <p className="text-sm text-text/70">
              Turn groundbreaking physics papers into reproducible simulations and actionable data.
            </p>
            
            <div className="flex space-x-4 pt-2">
              <FooterLink href="https://twitter.com" external aria-label="Twitter">
                <Twitter className="w-5 h-5 text-text/70 hover:text-primary transition-colors" />
              </FooterLink>
              <FooterLink href="https://github.com" external aria-label="GitHub">
                <Github className="w-5 h-5 text-text/70 hover:text-primary transition-colors" />
              </FooterLink>
              <FooterLink href="https://linkedin.com" external aria-label="LinkedIn">
                <Linkedin className="w-5 h-5 text-text/70 hover:text-primary transition-colors" />
              </FooterLink>
              <FooterLink href="mailto:info@scireplicate.com" external aria-label="Email us">
                <Mail className="w-5 h-5 text-text/70 hover:text-primary transition-colors" />
              </FooterLink>
            </div>
          </div>

          {/* Product */}
          <div>
            <FooterHeading>Product</FooterHeading>
            <ul className="space-y-3" aria-label="Product links">
              <li><FooterLink href="/features">Literature Analysis</FooterLink></li>
              <li><FooterLink href="/features">Simulation Engine</FooterLink></li>
              <li><FooterLink href="/features">Report Generation</FooterLink></li>
              <li><FooterLink href="/api">API Access</FooterLink></li>
              <li><FooterLink href="/pricing">Pricing</FooterLink></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <FooterHeading>Company</FooterHeading>
            <ul className="space-y-3" aria-label="Company links">
              <li><FooterLink href="/about">About Us</FooterLink></li>
              <li><FooterLink href="/careers">Careers</FooterLink></li>
              <li><FooterLink href="/blog">Blog</FooterLink></li>
              <li><FooterLink href="/press">Press</FooterLink></li>
              <li><FooterLink href="/partners">Partners</FooterLink></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <FooterHeading>Support</FooterHeading>
            <ul className="space-y-3" aria-label="Support links">
              <li><FooterLink href="/docs">Documentation</FooterLink></li>
              <li><FooterLink href="/help">Help Center</FooterLink></li>
              <li><FooterLink href="/contact">Contact</FooterLink></li>
              <li><FooterLink href="/status">Status</FooterLink></li>
              <li><FooterLink href="/privacy">Privacy Policy</FooterLink></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-text/70">
          <p>&copy; {currentYear} SciReplicate. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <FooterLink href="/terms">Terms of Service</FooterLink>
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
            <FooterLink href="/cookies">Cookie Policy</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
