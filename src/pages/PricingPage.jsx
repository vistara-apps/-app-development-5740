import React from 'react'
import PricingTable from '../components/PricingTable'
import { CheckCircle, HelpCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'

const PricingPage = () => {
  const faqs = [
    {
      question: "What types of physics papers can I analyze?",
      answer: "SciReplicate supports most physics research papers including theoretical physics, experimental studies, materials science, quantum mechanics, and computational physics. Papers should be in PDF format or accessible via URL (arXiv, DOI)."
    },
    {
      question: "How accurate are the AI-generated simulations?",
      answer: "Our AI achieves 85-95% accuracy in methodology extraction and parameter identification. Simulation accuracy depends on the complexity of the original research, with most replications showing <5% deviation from published results."
    },
    {
      question: "Can I modify the generated simulation code?",
      answer: "Yes! All generated Python code is fully editable. You can modify parameters, add custom analysis, and extend the simulations according to your research needs."
    },
    {
      question: "Do you support team collaboration?",
      answer: "Team collaboration features are available on Pro plans, allowing multiple researchers to share papers, simulations, and reports within your organization."
    },
    {
      question: "What happens to my uploaded papers?",
      answer: "Your papers are securely stored and processed in compliance with academic privacy standards. We never share your research data, and you retain full ownership of your uploaded content."
    },
    {
      question: "Is there API access available?",
      answer: "Yes, Pro plan subscribers get access to our REST API for integrating SciReplicate into existing research workflows and institutional systems."
    }
  ]

  return (
    <div className="py-8">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-text mb-4">
            Choose the Perfect Plan for Your Research
          </h1>
          <p className="text-xl text-text/70 max-w-3xl mx-auto">
            From individual researchers to large institutions, we have pricing that scales with your needs. 
            All plans include our core AI-powered analysis and simulation features.
          </p>
        </div>

        {/* Pricing Table */}
        <PricingTable />

        {/* Features Comparison */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Compare All Features</h2>
            <p className="text-lg text-text/70">
              See exactly what's included in each plan
            </p>
          </div>

          <div className="bg-surface rounded-lg shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-text">Features</th>
                    <th className="text-center py-4 px-6 font-semibold text-text">Free</th>
                    <th className="text-center py-4 px-6 font-semibold text-text">Basic</th>
                    <th className="text-center py-4 px-6 font-semibold text-text">Pro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { feature: "Papers per month", free: "2", basic: "10", pro: "Unlimited" },
                    { feature: "AI methodology extraction", free: true, basic: true, pro: true },
                    { feature: "Basic simulation generation", free: true, basic: true, pro: true },
                    { feature: "PDF upload", free: true, basic: true, pro: true },
                    { feature: "URL import (arXiv, DOI)", free: false, basic: true, pro: true },
                    { feature: "Advanced simulations", free: false, basic: true, pro: true },
                    { feature: "Comparison reports", free: false, basic: true, pro: true },
                    { feature: "Export capabilities", free: false, basic: true, pro: true },
                    { feature: "Email support", free: false, basic: true, pro: true },
                    { feature: "API access", free: false, basic: false, pro: true },
                    { feature: "Team collaboration", free: false, basic: false, pro: true },
                    { feature: "Custom reporting", free: false, basic: false, pro: true },
                    { feature: "Priority support", free: false, basic: false, pro: true },
                    { feature: "White-label reports", free: false, basic: false, pro: true }
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="py-4 px-6 text-text">{row.feature}</td>
                      <td className="py-4 px-6 text-center">
                        {typeof row.free === 'boolean' ? (
                          row.free ? (
                            <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <span className="text-text/30">—</span>
                          )
                        ) : (
                          <span className="text-text">{row.free}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {typeof row.basic === 'boolean' ? (
                          row.basic ? (
                            <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <span className="text-text/30">—</span>
                          )
                        ) : (
                          <span className="text-text">{row.basic}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {typeof row.pro === 'boolean' ? (
                          row.pro ? (
                            <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <span className="text-text/30">—</span>
                          )
                        ) : (
                          <span className="text-text">{row.pro}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-text/70">
              Get answers to common questions about SciReplicate
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-surface rounded-lg shadow-card p-6">
                <div className="flex items-start space-x-4">
                  <HelpCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-text mb-2">{faq.question}</h3>
                    <p className="text-text/70 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise CTA */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
          <div className="text-center max-w-3xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-text mb-4">Need Enterprise Features?</h2>
            <p className="text-lg text-text/70 mb-8">
              Large research institutions and organizations can benefit from custom solutions, 
              dedicated support, and specialized integrations.
            </p>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-text/70 mb-8">
                <div>✓ Custom deployment options</div>
                <div>✓ Dedicated account management</div>
                <div>✓ Custom integrations</div>
                <div>✓ Volume discounts</div>
                <div>✓ SLA guarantees</div>
                <div>✓ Training and onboarding</div>
              </div>
              <Button size="lg">
                Contact Enterprise Sales
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default PricingPage