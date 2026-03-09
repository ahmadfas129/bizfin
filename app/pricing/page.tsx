'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

const plans = [
  {
    name: 'Starter Plan',
    price: 9,
    period: 'month',
    features: [
      'Access to basic news articles',
      'Limited insights content',
      'Daily market updates',
      'Email newsletter',
    ],
  },
  {
    name: 'Professional Plan',
    price: 29,
    period: 'month',
    popular: true,
    features: [
      'Full access to all news and analysis',
      'Premium insights reports',
      'Real-time market data',
      'Priority newsletter access',
      'Unlimited article bookmarks',
    ],
  },
  {
    name: 'Enterprise Plan',
    price: 79,
    period: 'month',
    features: [
      'Unlimited premium articles',
      'Exclusive research reports',
      'Priority newsletter access',
      'API access',
      'Dedicated account manager',
      'Custom analytics',
    ],
  },
]

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null)
  const router = useRouter()
  const { isAuthenticated } = useAuth()

  const handleSubscribe = async (planName: string, price: number) => {
    if (!isAuthenticated) {
      router.push('/login?redirect=/pricing')
      return
    }

    setLoading(planName)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ planName, price }),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Failed to create checkout session')
        setLoading(null)
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('An error occurred')
      setLoading(null)
    }
  }

  return (
    <div className="py-16 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Get access to premium financial news and market insights tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-lg shadow-lg p-8 relative ${
                plan.popular ? 'border-4 border-primary transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h2>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-extrabold text-primary">${plan.price}</span>
                  <span className="text-text-secondary ml-2">/ {plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="h-6 w-6 text-primary mr-3 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.name, plan.price)}
                disabled={loading !== null}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'bg-light text-primary hover:bg-gray-200'
                } disabled:opacity-50`}
              >
                {loading === plan.name ? 'Processing...' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-text-secondary">
            All plans include a 30-day money-back guarantee. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  )
}
