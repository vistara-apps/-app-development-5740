import React from 'react'
import { Check, Zap, Crown, Gift } from 'lucide-react'
import { Button } from './ui/Button'

const PricingTable = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      icon: Gift,
      description: 'Perfect for getting started',
      features: [
        '2 papers per month',
        'Basic analysis',
        'Simple simulations',
        'Community support',
        'PDF upload only'
      ],
      limitations: [
        'No advanced features',
        'Limited simulation time',
        'No priority support'
      ],
      buttonText: 'Get Started',
      variant: 'free',
      popular: false
    },
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      icon: Zap,
      description: 'For regular researchers',
      features: [
        '10 papers per month',
        'Advanced analysis',
        'Full simulation suite',
        'Email support',
        'URL import support',
        'Basic reporting',
        'Export capabilities'
      ],
      limitations: [],
      buttonText: 'Start Trial',
      variant: 'basic',
      popular: true
    },
    {
      name: 'Pro',
      price: '$99',
      period: '/month',
      icon: Crown,
      description: 'For power users and teams',
      features: [
        'Unlimited papers',
        'AI-powered insights',
        'Advanced simulations',
        'Priority support',
        'API access',
        'Custom reporting',
        'Team collaboration',
        'Data export API',
        'White-label reports'
      ],
      limitations: [],
      buttonText: 'Contact Sales',
      variant: 'pro',
      popular: false
    }
  ]

  const getButtonVariant = (plan) => {
    if (plan.popular) return 'primary'
    if (plan.variant === 'free') return 'secondary'
    if (plan.variant === 'pro') return 'accent'
    return 'primary'
  }

  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-display mb-4">Choose Your Plan</h2>
        <p className="text-lg text-text/70 max-w-2xl mx-auto">
          Select the perfect plan for your research needs. All plans include our core analysis features.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => {
          const Icon = plan.icon
          return (
            <div
              key={plan.name}
              className={`bg-surface rounded-lg shadow-card p-6 relative ${
                plan.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                  plan.variant === 'free' ? 'bg-muted' :
                  plan.variant === 'pro' ? 'bg-accent/20' : 'bg-primary/20'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    plan.variant === 'free' ? 'text-text' :
                    plan.variant === 'pro' ? 'text-accent' : 'text-primary'
                  }`} />
                </div>
                <h3 className="text-xl font-bold text-text mb-2">{plan.name}</h3>
                <p className="text-text/60 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-3xl font-bold text-text">{plan.price}</span>
                  <span className="text-text/60 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-text text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={getButtonVariant(plan)}
                className="w-full"
                size="md"
              >
                {plan.buttonText}
              </Button>

              {plan.limitations.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-text/50 mb-2">Limitations:</p>
                  <ul className="space-y-1">
                    {plan.limitations.map((limitation, index) => (
                      <li key={index} className="text-xs text-text/50">
                        • {limitation}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="text-center mt-12">
        <p className="text-text/60 mb-4">All plans include a 14-day free trial</p>
        <div className="flex items-center justify-center space-x-6 text-sm text-text/60">
          <span>✓ Cancel anytime</span>
          <span>✓ No setup fees</span>
          <span>✓ 24/7 support</span>
        </div>
      </div>
    </div>
  )
}

export default PricingTable