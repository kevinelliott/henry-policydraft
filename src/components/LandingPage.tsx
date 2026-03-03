'use client'
import { useState } from 'react'
import Dashboard from './Dashboard'

export default function LandingPage() {
  const [showApp, setShowApp] = useState(false)

  if (showApp) return <Dashboard />

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        <nav className="relative max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PolicyDraft</span>
          </div>
          <button
            onClick={() => setShowApp(true)}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition cursor-pointer"
          >
            Start Free →
          </button>
        </nav>

        <div className="relative max-w-4xl mx-auto px-6 pt-20 pb-28 text-center">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span>⚠️</span> Missing policies = $10K–$500K+ in fines
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Professional Employee Handbook
            <span className="text-indigo-600"> in 15 Minutes</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Answer a few questions about your business. Get a state-compliant handbook with compliance scoring, 
            gap analysis, and legal exposure estimates. <strong>$29/mo, not $5,000.</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowApp(true)}
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 cursor-pointer"
            >
              Generate Your Handbook Free →
            </button>
            <a href="#pricing" className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border border-gray-200 hover:border-gray-300 transition">
              See Pricing
            </a>
          </div>
        </div>
      </header>

      {/* Problem Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">The $500K Problem No One Talks About</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Small businesses without proper employee handbooks face federal fines, state penalties, 
          and employee lawsuits. Most don&apos;t know what policies they&apos;re missing until it&apos;s too late.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '⚖️', title: 'Legal Exposure', desc: 'Missing an anti-harassment policy? That\'s a Title VII violation. Average settlement: $40,000.' },
            { icon: '🏛️', title: 'State Compliance', desc: 'California alone requires 6+ specific policies. Most small businesses miss at least 2.' },
            { icon: '💰', title: 'Cost of Lawyers', desc: 'Employment lawyers charge $2,000-$5,000 for a handbook. And it\'s outdated in 6 months.' },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-8">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-indigo-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Company Setup', desc: 'Enter your company name, state, industry, and size.' },
              { step: '2', title: 'Select Policies', desc: 'We recommend required policies. Add optional ones that fit your business.' },
              { step: '3', title: 'Customize', desc: 'Fill in your specific details — pay schedule, PTO days, HR contacts.' },
              { step: '4', title: 'Download', desc: 'Get a professional handbook + compliance score + gap analysis.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intelligence */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Built-In Compliance Intelligence</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Not just a template generator — PolicyDraft analyzes your handbook for gaps, scores your compliance, 
          and estimates your legal exposure.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '📊', title: 'Handbook Strength Score', desc: 'A-F grade showing how complete and compliant your handbook is. See exactly where you stand.' },
            { icon: '🔍', title: 'Compliance Gap Analysis', desc: 'Identifies missing required policies by federal law and your specific state requirements.' },
            { icon: '💸', title: 'Legal Exposure Estimate', desc: 'Calculates your potential fine range from missing policies. See the dollar cost of gaps.' },
            { icon: '🗺️', title: 'State Requirements Map', desc: 'Auto-detects which policies your state mandates. Never miss a state-specific requirement.' },
            { icon: '📋', title: 'Category Coverage', desc: 'Visual breakdown of policy coverage across 8 categories — from anti-discrimination to termination.' },
            { icon: '📥', title: 'Downloadable Handbook', desc: 'Professional, formatted document ready to distribute to employees. Not a template — YOUR handbook.' },
          ].map((item, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-6 hover:border-indigo-300 transition">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why PolicyDraft?</h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-4 gap-4 p-4 bg-gray-100 font-bold text-sm">
              <div>Feature</div>
              <div className="text-center">Employment Lawyer</div>
              <div className="text-center">Bambee</div>
              <div className="text-center text-indigo-600">PolicyDraft</div>
            </div>
            {[
              ['Price', '$2,000-$5,000', '$99/mo', '$29/mo'],
              ['Time to Create', '2-4 weeks', '1-2 weeks', '15 minutes'],
              ['State Compliance', '✅', '✅', '✅'],
              ['Compliance Scoring', '❌', '❌', '✅'],
              ['Gap Analysis', '❌', 'Manual', '✅ Automatic'],
              ['Legal Exposure Est.', '❌', '❌', '✅'],
              ['Updates', '$500+ each', 'Included', 'Included'],
              ['Self-Service', '❌', '❌', '✅'],
            ].map(([feature, lawyer, bambee, us], i) => (
              <div key={i} className={`grid grid-cols-4 gap-4 p-4 text-sm ${i % 2 ? 'bg-gray-50' : ''}`}>
                <div className="font-medium">{feature}</div>
                <div className="text-center text-gray-600">{lawyer}</div>
                <div className="text-center text-gray-600">{bambee}</div>
                <div className="text-center font-semibold text-indigo-600">{us}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
        <p className="text-gray-600 text-center mb-12">One bad hire decision or missed policy costs more than a year of PolicyDraft.</p>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { name: 'Free', price: '$0', period: 'forever', features: ['1 handbook', '5 policies max', 'Compliance score', 'Basic gap analysis'], cta: 'Start Free' },
            { name: 'Pro', price: '$29', period: '/mo', features: ['Unlimited handbooks', 'All 17+ policies', 'Full compliance scoring', 'Legal exposure estimates', 'State requirement detection', 'Download & export', 'Revision history'], cta: 'Start Pro', featured: true },
            { name: 'Business', price: '$79', period: '/mo', features: ['Everything in Pro', 'Multiple locations', 'Custom policies', 'Employee acknowledgment portal', 'Annual compliance audit', 'Priority support'], cta: 'Contact Sales' },
          ].map((plan, i) => (
            <div key={i} className={`rounded-2xl p-8 ${plan.featured ? 'bg-indigo-600 text-white ring-2 ring-indigo-600 scale-105' : 'bg-white border border-gray-200'}`}>
              <h3 className={`text-lg font-bold mb-1 ${plan.featured ? '' : 'text-gray-900'}`}>{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className={`text-sm ${plan.featured ? 'text-indigo-200' : 'text-gray-500'}`}>{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <span>{plan.featured ? '✓' : '✓'}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setShowApp(true)}
                className={`w-full py-3 rounded-lg font-semibold transition cursor-pointer ${
                  plan.featured ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="text-white font-bold">PolicyDraft</span>
          </div>
          <p className="text-sm">Professional employee handbooks for small businesses. Not legal advice.</p>
          <p className="text-xs mt-4">© {new Date().getFullYear()} PolicyDraft. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
