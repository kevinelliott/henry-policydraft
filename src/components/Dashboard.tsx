'use client'
import { useState, useCallback } from 'react'
import {
  POLICY_TEMPLATES,
  POLICY_CATEGORIES,
  STATE_REQUIREMENTS,
  analyzeComplianceGaps,
  calculateHandbookScore,
  calculateLegalExposure,
  generateHandbook,
} from '@/lib/policies'

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'
]

const INDUSTRIES = [
  'Technology', 'Healthcare', 'Retail', 'Restaurant / Food Service', 'Construction', 'Professional Services',
  'Manufacturing', 'Education', 'Real Estate', 'Finance', 'Nonprofit', 'Other'
]

type Step = 'setup' | 'policies' | 'customize' | 'review'

export default function Dashboard() {
  const [step, setStep] = useState<Step>('setup')
  
  // Company setup
  const [companyName, setCompanyName] = useState('')
  const [state, setState] = useState('')
  const [industry, setIndustry] = useState('')
  const [employeeCount, setEmployeeCount] = useState(10)
  
  // Policy selection
  const [selectedPolicies, setSelectedPolicies] = useState<string[]>([])
  
  // Variable values
  const [variables, setVariables] = useState<Record<string, string>>({})

  // Step 1: Setup complete
  const handleSetupComplete = useCallback(() => {
    // Auto-select required policies
    const autoSelect: string[] = []
    for (const policy of POLICY_TEMPLATES) {
      if (policy.required) autoSelect.push(policy.id)
      if (policy.stateRequired?.includes(state)) autoSelect.push(policy.id)
      if (policy.id === 'fmla-leave' && employeeCount >= 50) autoSelect.push(policy.id)
    }
    setSelectedPolicies([...new Set(autoSelect)])
    setVariables(prev => ({ ...prev, company_name: companyName }))
    setStep('policies')
  }, [companyName, state, employeeCount])

  const togglePolicy = (id: string) => {
    setSelectedPolicies(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  // Get all needed variables
  const getNeededVariables = useCallback(() => {
    const needed = new Set<string>()
    for (const policy of POLICY_TEMPLATES) {
      if (selectedPolicies.includes(policy.id)) {
        for (const v of policy.variables) {
          if (v !== 'company_name') needed.add(v)
        }
      }
    }
    return Array.from(needed)
  }, [selectedPolicies])

  const variableLabels: Record<string, string> = {
    authorized_title: 'Authorized signing title (e.g., "CEO", "Owner")',
    hr_contact: 'HR contact person or department',
    pay_frequency: 'Pay frequency (e.g., "bi-weekly", "semi-monthly")',
    pay_day: 'Payday (e.g., "every other Friday")',
    sick_hours_per_period: 'Sick leave hours accrued per period',
    sick_accrual_period: 'Sick leave accrual period (e.g., "month", "pay period")',
    sick_max_hours: 'Maximum sick leave hours accrual',
    pto_tier1: 'PTO days (0-2 years)',
    pto_tier2: 'PTO days (3-5 years)',
    pto_tier3: 'PTO days (6+ years)',
    pto_notice_days: 'PTO advance notice (days)',
    pto_carryover_days: 'PTO carryover limit (days)',
    notice_period: 'Resignation notice period (weeks)',
    training_deadline_days: 'Harassment training deadline (days from hire)',
    meal_break_threshold: 'Meal break required after (hours)',
    meal_break_minutes: 'Meal break length (minutes)',
    rest_break_minutes: 'Rest break length (minutes)',
  }

  const gaps = analyzeComplianceGaps(selectedPolicies, state, employeeCount)
  const score = calculateHandbookScore(selectedPolicies, state, employeeCount)
  const exposure = calculateLegalExposure(gaps)

  const handleDownload = () => {
    const doc = generateHandbook(selectedPolicies, { ...variables, company_name: companyName }, state, employeeCount)
    const blob = new Blob([doc], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${companyName.replace(/\s+/g, '-').toLowerCase()}-employee-handbook.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const gradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-600 bg-green-50 border-green-200'
      case 'B': return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'C': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'D': return 'text-orange-600 bg-orange-50 border-orange-200'
      default: return 'text-red-600 bg-red-50 border-red-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900">PolicyDraft</span>
          </div>
          <div className="flex items-center gap-1 text-sm">
            {(['setup', 'policies', 'customize', 'review'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center">
                {i > 0 && <div className="w-8 h-px bg-gray-300 mx-1" />}
                <button
                  onClick={() => {
                    if (s === 'setup' || (s === 'policies' && step !== 'setup') || 
                        (s === 'customize' && (step === 'customize' || step === 'review')) ||
                        (s === 'review' && step === 'review')) {
                      setStep(s)
                    }
                  }}
                  className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
                    step === s ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* STEP 1: Setup */}
        {step === 'setup' && (
          <div className="max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">Company Setup</h1>
            <p className="text-gray-600 mb-8">Tell us about your business so we can recommend the right policies.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">Company Name *</label>
                <input
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Acme Inc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">State *</label>
                <select
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select state...</option>
                  {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {state && STATE_REQUIREMENTS[state] && (
                  <p className="text-sm text-indigo-600 mt-1">
                    {state} requires {STATE_REQUIREMENTS[state]?.length || 0} additional policies beyond federal requirements.
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Industry</label>
                <select
                  value={industry}
                  onChange={e => setIndustry(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select industry...</option>
                  {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Number of Employees: {employeeCount}</label>
                <input
                  type="range"
                  min={1}
                  max={500}
                  value={employeeCount}
                  onChange={e => setEmployeeCount(parseInt(e.target.value))}
                  className="w-full accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>1</span>
                  <span>50</span>
                  <span>100</span>
                  <span>250</span>
                  <span>500</span>
                </div>
                {employeeCount >= 50 && (
                  <p className="text-sm text-amber-600 mt-1">
                    ⚠️ FMLA applies to employers with 50+ employees.
                  </p>
                )}
              </div>
              <button
                onClick={handleSetupComplete}
                disabled={!companyName || !state}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
              >
                Continue to Policies →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Policy Selection */}
        {step === 'policies' && (
          <div>
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Select Policies</h1>
                <p className="text-gray-600">Required policies are pre-selected. Add optional policies that fit your business.</p>
              </div>
              {/* Mini score */}
              <div className={`px-4 py-3 rounded-xl border ${gradeColor(score.grade)} text-center min-w-[100px]`}>
                <div className="text-3xl font-extrabold">{score.grade}</div>
                <div className="text-xs font-medium">{score.score}/100</div>
              </div>
            </div>

            {/* Compliance Alert */}
            {gaps.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <div className="font-bold text-red-800 mb-1">⚠️ {gaps.length} Compliance Gap{gaps.length > 1 ? 's' : ''} Detected</div>
                <div className="text-red-700 text-sm">
                  Estimated legal exposure: ${exposure.minExposure.toLocaleString()} – ${exposure.maxExposure.toLocaleString()}
                </div>
              </div>
            )}

            {POLICY_CATEGORIES.map(category => {
              const catPolicies = POLICY_TEMPLATES.filter(p => p.category === category)
              if (catPolicies.length === 0) return null
              return (
                <div key={category} className="mb-8">
                  <h2 className="text-lg font-bold mb-3 text-gray-900">{category}</h2>
                  <div className="space-y-2">
                    {catPolicies.map(policy => {
                      const isSelected = selectedPolicies.includes(policy.id)
                      const isRequired = policy.required || policy.stateRequired?.includes(state) || (policy.id === 'fmla-leave' && employeeCount >= 50)
                      const gap = gaps.find(g => g.policyId === policy.id)
                      return (
                        <div
                          key={policy.id}
                          onClick={() => !isRequired && togglePolicy(policy.id)}
                          className={`p-4 rounded-xl border transition cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50 border-indigo-300'
                              : gap ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                              isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'
                            }`}>
                              {isSelected && <span className="text-white text-xs">✓</span>}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-semibold">{policy.name}</span>
                                {isRequired && (
                                  <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
                                    {policy.stateRequired?.includes(state) ? `Required (${state})` : 'Required (Federal)'}
                                  </span>
                                )}
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                  policy.riskLevel === 'critical' ? 'bg-red-100 text-red-700' :
                                  policy.riskLevel === 'high' ? 'bg-orange-100 text-orange-700' :
                                  policy.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-green-100 text-green-700'
                                }`}>
                                  {policy.riskLevel} risk
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">{policy.description}</p>
                              {gap && !isSelected && (
                                <p className="text-sm text-red-600 mt-1 font-medium">
                                  ⚠️ {gap.reason} — Est. fine: {gap.estimatedFine}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}

            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep('setup')} className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition cursor-pointer">
                ← Back
              </button>
              <button
                onClick={() => setStep('customize')}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition cursor-pointer"
              >
                Customize Details →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Customize Variables */}
        {step === 'customize' && (
          <div className="max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">Customize Your Handbook</h1>
            <p className="text-gray-600 mb-8">Fill in the details specific to your business.</p>
            
            <div className="space-y-4">
              {getNeededVariables().map(v => (
                <div key={v}>
                  <label className="block text-sm font-medium mb-1">
                    {variableLabels[v] || v.replace(/_/g, ' ')}
                  </label>
                  <input
                    value={variables[v] || ''}
                    onChange={e => setVariables(prev => ({ ...prev, [v]: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder={variableLabels[v] || ''}
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep('policies')} className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition cursor-pointer">
                ← Back
              </button>
              <button
                onClick={() => setStep('review')}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition cursor-pointer"
              >
                Review & Download →
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Review & Download */}
        {step === 'review' && (
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Handbook is Ready</h1>
            <p className="text-gray-600 mb-8">Review your compliance score, address any gaps, and download your handbook.</p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Score Card */}
              <div className={`rounded-2xl border-2 p-6 text-center ${gradeColor(score.grade)}`}>
                <div className="text-6xl font-extrabold">{score.grade}</div>
                <div className="text-2xl font-bold">{score.score}/100</div>
                <div className="text-sm font-medium mt-1">Handbook Strength</div>
              </div>
              
              {/* Coverage */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
                <div className="text-4xl font-extrabold text-gray-900">{selectedPolicies.length}/{POLICY_TEMPLATES.length}</div>
                <div className="text-sm text-gray-600 mt-1">Policies Included</div>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                  <div
                    className="bg-indigo-600 h-3 rounded-full transition-all"
                    style={{ width: `${(selectedPolicies.length / POLICY_TEMPLATES.length) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">{score.breakdown.coverage}% coverage</div>
              </div>

              {/* Legal Exposure */}
              <div className={`rounded-2xl border p-6 text-center ${gaps.length > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                {gaps.length > 0 ? (
                  <>
                    <div className="text-3xl font-extrabold text-red-700">
                      ${exposure.maxExposure >= 1000000 ? `${(exposure.maxExposure / 1000000).toFixed(1)}M` : `${(exposure.maxExposure / 1000).toFixed(0)}K`}
                    </div>
                    <div className="text-sm text-red-600 mt-1">Max Legal Exposure</div>
                    <div className="text-xs text-red-500 mt-2">{gaps.length} gap{gaps.length > 1 ? 's' : ''} remaining</div>
                  </>
                ) : (
                  <>
                    <div className="text-4xl font-extrabold text-green-700">✓</div>
                    <div className="text-sm text-green-600 mt-1">All Required Policies Covered</div>
                    <div className="text-xs text-green-500 mt-2">$0 estimated exposure</div>
                  </>
                )}
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
              <h2 className="font-bold mb-4">Policy Coverage by Category</h2>
              <div className="space-y-3">
                {POLICY_CATEGORIES.map(category => {
                  const total = POLICY_TEMPLATES.filter(p => p.category === category).length
                  const selected = POLICY_TEMPLATES.filter(p => p.category === category && selectedPolicies.includes(p.id)).length
                  const pct = total > 0 ? (selected / total) * 100 : 0
                  return (
                    <div key={category}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{category}</span>
                        <span className="text-gray-500">{selected}/{total}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${pct === 100 ? 'bg-green-500' : pct > 0 ? 'bg-indigo-500' : 'bg-gray-300'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Gaps */}
            {gaps.length > 0 && (
              <div className="bg-red-50 rounded-2xl border border-red-200 p-6 mb-8">
                <h2 className="font-bold text-red-800 mb-4">⚠️ Compliance Gaps ({gaps.length})</h2>
                <div className="space-y-3">
                  {gaps.map(gap => (
                    <div key={gap.policyId} className="bg-white rounded-xl p-4 border border-red-100">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{gap.policyName}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          gap.riskLevel === 'critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {gap.riskLevel}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{gap.reason}</p>
                      <p className="text-sm text-red-600 mt-1">Est. fine: {gap.estimatedFine}</p>
                      <button
                        onClick={() => {
                          togglePolicy(gap.policyId)
                        }}
                        className="text-sm text-indigo-600 font-medium mt-2 hover:underline cursor-pointer"
                      >
                        + Add this policy
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-indigo-50 rounded-2xl border border-indigo-200 p-6 mb-8">
              <h2 className="font-bold text-indigo-800 mb-3">💡 Recommendations</h2>
              <ul className="space-y-2 text-sm text-indigo-700">
                {score.grade !== 'A' && <li>• Add all remaining policies to reach an A grade and minimize legal exposure.</li>}
                {!selectedPolicies.includes('pto-policy') && <li>• Consider adding a PTO policy — it&apos;s one of the most-requested employee benefits.</li>}
                {!selectedPolicies.includes('social-media') && <li>• A social media policy protects your brand reputation and sets clear boundaries.</li>}
                {!selectedPolicies.includes('drug-alcohol') && <li>• A drug & alcohol policy is recommended for safety-sensitive industries.</li>}
                {state === 'CA' && <li>• California has some of the strictest employment laws. Double-check all state-required policies are included.</li>}
                {employeeCount >= 50 && !selectedPolicies.includes('fmla-leave') && <li>• With 50+ employees, FMLA is mandatory. Add the FMLA Leave policy immediately.</li>}
                <li>• Review and update your handbook annually to stay compliant with changing laws.</li>
              </ul>
            </div>

            {/* Download */}
            <div className="flex gap-4">
              <button onClick={() => setStep('customize')} className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition cursor-pointer">
                ← Back
              </button>
              <button
                onClick={handleDownload}
                className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 cursor-pointer"
              >
                📥 Download Employee Handbook
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
