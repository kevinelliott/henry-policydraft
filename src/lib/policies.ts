// Policy templates with state-aware compliance requirements
export interface PolicyTemplate {
  id: string
  category: string
  name: string
  description: string
  required: boolean // federally required
  stateRequired?: string[] // states where it's required
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  template: string
  variables: string[]
}

export const POLICY_CATEGORIES = [
  'Employment Basics',
  'Compensation & Benefits',
  'Time Off & Leave',
  'Workplace Conduct',
  'Safety & Security',
  'Technology & Privacy',
  'Anti-Discrimination',
  'Termination & Separation',
] as const

export const STATE_REQUIREMENTS: Record<string, string[]> = {
  CA: ['paid-sick-leave', 'sexual-harassment-training', 'meal-break', 'pregnancy-accommodation', 'pay-transparency', 'bereavement-leave'],
  NY: ['paid-sick-leave', 'sexual-harassment-training', 'lactation-accommodation', 'pay-transparency'],
  IL: ['paid-sick-leave', 'sexual-harassment-training', 'meal-break', 'pay-transparency'],
  WA: ['paid-sick-leave', 'pay-transparency'],
  CO: ['paid-sick-leave', 'pay-transparency'],
  CT: ['paid-sick-leave', 'sexual-harassment-training'],
  MA: ['paid-sick-leave', 'domestic-violence-leave'],
  NJ: ['paid-sick-leave'],
  OR: ['paid-sick-leave', 'predictive-scheduling'],
  TX: [],
  FL: [],
}

export const POLICY_TEMPLATES: PolicyTemplate[] = [
  // EMPLOYMENT BASICS
  {
    id: 'at-will-employment',
    category: 'Employment Basics',
    name: 'At-Will Employment',
    description: 'Establishes the at-will nature of employment and mutual termination rights.',
    required: true,
    riskLevel: 'critical',
    template: `AT-WILL EMPLOYMENT

Employment with {{company_name}} is on an "at-will" basis. This means that either the employee or {{company_name}} may terminate the employment relationship at any time, with or without cause, and with or without notice.

Nothing in this handbook or any other {{company_name}} document should be understood as creating a contract of employment, guaranteed or continued employment, or any right to employment.

Only the {{authorized_title}} of {{company_name}} has the authority to enter into any agreement for employment for any specified period of time or to make any agreement contrary to the at-will relationship.`,
    variables: ['company_name', 'authorized_title'],
  },
  {
    id: 'equal-opportunity',
    category: 'Anti-Discrimination',
    name: 'Equal Employment Opportunity',
    description: 'Federal requirement prohibiting discrimination in employment decisions.',
    required: true,
    riskLevel: 'critical',
    template: `EQUAL EMPLOYMENT OPPORTUNITY

{{company_name}} is committed to providing equal employment opportunities to all employees and applicants. We do not discriminate based on race, color, religion, sex (including pregnancy, sexual orientation, and gender identity), national origin, age (40 or older), disability, genetic information, veteran status, or any other characteristic protected by applicable federal, state, or local law.

This policy applies to all terms and conditions of employment, including but not limited to hiring, placement, promotion, termination, layoff, recall, transfer, leaves of absence, compensation, and training.

Employees who believe they have been discriminated against should report the matter immediately to {{hr_contact}} or {{authorized_title}}.`,
    variables: ['company_name', 'hr_contact', 'authorized_title'],
  },
  {
    id: 'anti-harassment',
    category: 'Anti-Discrimination',
    name: 'Anti-Harassment Policy',
    description: 'Prohibits all forms of workplace harassment including sexual harassment.',
    required: true,
    riskLevel: 'critical',
    template: `ANTI-HARASSMENT POLICY

{{company_name}} is committed to maintaining a work environment free from all forms of harassment, including sexual harassment. Harassment based on any protected characteristic is strictly prohibited.

Sexual harassment includes unwelcome sexual advances, requests for sexual favors, and other verbal, visual, or physical conduct of a sexual nature when:
• Submission is made a condition of employment
• Submission or rejection is used as a basis for employment decisions
• The conduct unreasonably interferes with work performance or creates an intimidating, hostile, or offensive work environment

Reporting: Any employee who experiences or witnesses harassment must report it immediately to {{hr_contact}} or {{authorized_title}}. Reports can also be made anonymously.

Investigation: All complaints will be investigated promptly, thoroughly, and impartially. {{company_name}} will take appropriate corrective action when warranted.

No Retaliation: {{company_name}} strictly prohibits retaliation against anyone who reports harassment or participates in an investigation.`,
    variables: ['company_name', 'hr_contact', 'authorized_title'],
  },
  {
    id: 'ada-accommodation',
    category: 'Anti-Discrimination',
    name: 'ADA Reasonable Accommodation',
    description: 'Federal requirement to provide reasonable accommodations for disabilities.',
    required: true,
    riskLevel: 'critical',
    template: `REASONABLE ACCOMMODATION (ADA)

{{company_name}} complies with the Americans with Disabilities Act (ADA) and applicable state laws. We provide reasonable accommodations to qualified individuals with disabilities who are employees or applicants for employment, unless doing so would cause undue hardship.

If you need an accommodation to perform the essential functions of your job or to participate in the application process, please contact {{hr_contact}} to begin the interactive process.

All accommodation requests will be handled confidentially to the extent possible.`,
    variables: ['company_name', 'hr_contact'],
  },
  // COMPENSATION & BENEFITS
  {
    id: 'pay-schedule',
    category: 'Compensation & Benefits',
    name: 'Pay Schedule & Overtime',
    description: 'Defines pay periods, overtime eligibility, and compensation practices.',
    required: true,
    riskLevel: 'high',
    template: `PAY SCHEDULE & OVERTIME

Pay Period: {{company_name}} pays employees on a {{pay_frequency}} basis. Paychecks are distributed on {{pay_day}}.

Overtime: Non-exempt employees are entitled to overtime pay at 1.5 times their regular rate for hours worked in excess of 40 in a workweek. All overtime must be approved in advance by your supervisor. Working unauthorized overtime is grounds for disciplinary action, but all hours worked will be compensated.

Timekeeping: Non-exempt employees must accurately record all hours worked. Falsifying time records is grounds for immediate termination.

Deductions: {{company_name}} will make only deductions required by law or authorized in writing by the employee.`,
    variables: ['company_name', 'pay_frequency', 'pay_day'],
  },
  {
    id: 'paid-sick-leave',
    category: 'Time Off & Leave',
    name: 'Paid Sick Leave',
    description: 'Sick leave policy — required in many states.',
    required: false,
    stateRequired: ['CA', 'NY', 'WA', 'CO', 'CT', 'MA', 'NJ', 'OR', 'IL'],
    riskLevel: 'high',
    template: `PAID SICK LEAVE

{{company_name}} provides paid sick leave to eligible employees in accordance with applicable law.

Accrual: Employees accrue {{sick_hours_per_period}} hours of paid sick leave per {{sick_accrual_period}}. Maximum accrual: {{sick_max_hours}} hours.

Permitted Uses:
• Employee's own illness, injury, or medical appointment
• Care of a family member's illness, injury, or medical appointment
• Reasons related to domestic violence, sexual assault, or stalking
• Closure of the employee's place of business or child's school due to public health emergency

Notice: Employees should provide reasonable advance notice when the need for sick leave is foreseeable.

No Retaliation: {{company_name}} will not retaliate against any employee for using sick leave.`,
    variables: ['company_name', 'sick_hours_per_period', 'sick_accrual_period', 'sick_max_hours'],
  },
  {
    id: 'fmla-leave',
    category: 'Time Off & Leave',
    name: 'FMLA Leave',
    description: 'Family and Medical Leave Act — required for employers with 50+ employees.',
    required: false,
    riskLevel: 'high',
    template: `FAMILY AND MEDICAL LEAVE (FMLA)

Eligible employees of {{company_name}} may take up to 12 weeks of unpaid, job-protected leave per year for:
• Birth and care of a newborn child
• Placement of a child for adoption or foster care
• Care of a spouse, child, or parent with a serious health condition
• A serious health condition that makes the employee unable to work
• Qualifying exigencies related to a family member's military service

Eligibility: Employees who have worked for {{company_name}} for at least 12 months and at least 1,250 hours in the preceding 12 months.

Benefits Continuation: Health insurance coverage will be maintained during approved FMLA leave under the same terms as active employment.

Return to Work: Employees returning from FMLA leave are entitled to be restored to their original or equivalent position.`,
    variables: ['company_name'],
  },
  {
    id: 'pto-policy',
    category: 'Time Off & Leave',
    name: 'Paid Time Off (PTO)',
    description: 'Vacation and personal time off policy.',
    required: false,
    riskLevel: 'medium',
    template: `PAID TIME OFF (PTO)

{{company_name}} provides paid time off to eligible full-time employees.

Accrual Schedule:
• 0-2 years of service: {{pto_tier1}} days per year
• 3-5 years of service: {{pto_tier2}} days per year
• 6+ years of service: {{pto_tier3}} days per year

Requesting PTO: Employees should submit PTO requests to their supervisor at least {{pto_notice_days}} days in advance when possible. Requests are approved based on business needs.

Carryover: Unused PTO may be carried over up to a maximum of {{pto_carryover_days}} days. Any excess is forfeited at the end of the year.

Payout: Upon separation from employment, accrued but unused PTO will be paid out at the employee's regular rate.`,
    variables: ['company_name', 'pto_tier1', 'pto_tier2', 'pto_tier3', 'pto_notice_days', 'pto_carryover_days'],
  },
  // WORKPLACE CONDUCT
  {
    id: 'drug-alcohol',
    category: 'Workplace Conduct',
    name: 'Drug & Alcohol Policy',
    description: 'Prohibits substance use in the workplace and defines testing procedures.',
    required: false,
    riskLevel: 'high',
    template: `DRUG AND ALCOHOL POLICY

{{company_name}} is committed to maintaining a drug-free workplace. The manufacture, distribution, dispensation, possession, or use of controlled substances or alcohol on company premises or while conducting company business is strictly prohibited.

Employees may not report to work under the influence of drugs or alcohol. Violation of this policy will result in disciplinary action, up to and including immediate termination.

Testing: {{company_name}} reserves the right to conduct drug and alcohol testing in accordance with applicable law, including pre-employment, reasonable suspicion, post-accident, and random testing.

Prescription Medications: Employees taking prescription medications that may impair their ability to perform their duties must notify {{hr_contact}}.`,
    variables: ['company_name', 'hr_contact'],
  },
  {
    id: 'code-of-conduct',
    category: 'Workplace Conduct',
    name: 'Standards of Conduct',
    description: 'General expectations for employee behavior and disciplinary procedures.',
    required: false,
    riskLevel: 'medium',
    template: `STANDARDS OF CONDUCT

{{company_name}} expects all employees to conduct themselves in a professional manner. The following behaviors may result in disciplinary action, up to and including termination:

• Theft, dishonesty, or fraud
• Violence, threats, or intimidation
• Insubordination or refusal to perform assigned duties
• Excessive absenteeism or tardiness
• Unauthorized disclosure of confidential information
• Damage to company property
• Violation of any company policy

Progressive Discipline: {{company_name}} generally follows a progressive discipline process (verbal warning → written warning → suspension → termination), but reserves the right to skip steps based on severity.`,
    variables: ['company_name'],
  },
  {
    id: 'social-media',
    category: 'Technology & Privacy',
    name: 'Social Media Policy',
    description: 'Guidelines for employee social media use as it relates to the company.',
    required: false,
    riskLevel: 'medium',
    template: `SOCIAL MEDIA POLICY

Employees of {{company_name}} are expected to use good judgment when using social media, including personal accounts.

Guidelines:
• Do not disclose confidential or proprietary company information
• Do not speak on behalf of {{company_name}} unless authorized
• Do not post content that could be considered harassment or discrimination
• Clearly state that views expressed are your own, not those of {{company_name}}

Personal Use: Limited personal social media use during work hours is permitted, provided it does not interfere with job performance.

{{company_name}} respects employees' rights to engage in protected concerted activity under the National Labor Relations Act.`,
    variables: ['company_name'],
  },
  {
    id: 'confidentiality',
    category: 'Technology & Privacy',
    name: 'Confidentiality & Data Protection',
    description: 'Protects company trade secrets and sensitive information.',
    required: false,
    riskLevel: 'high',
    template: `CONFIDENTIALITY AND DATA PROTECTION

Employees of {{company_name}} may have access to confidential and proprietary information, including but not limited to: trade secrets, financial data, customer information, business strategies, and employee records.

Obligations:
• Do not disclose confidential information to unauthorized persons, inside or outside the company
• Use confidential information only for legitimate business purposes
• Return all company materials upon separation from employment
• Report any suspected data breach to {{hr_contact}} immediately

These obligations continue after the end of your employment with {{company_name}}.`,
    variables: ['company_name', 'hr_contact'],
  },
  {
    id: 'workplace-safety',
    category: 'Safety & Security',
    name: 'Workplace Safety (OSHA)',
    description: 'General safety policy and reporting requirements.',
    required: true,
    riskLevel: 'critical',
    template: `WORKPLACE SAFETY

{{company_name}} is committed to providing a safe and healthy work environment in compliance with the Occupational Safety and Health Act (OSHA) and applicable state safety laws.

Employee Responsibilities:
• Follow all safety rules and procedures
• Use required personal protective equipment
• Report unsafe conditions, equipment, or practices immediately
• Report all work-related injuries and illnesses promptly

Reporting: Report any workplace injury, illness, or safety concern to your supervisor and {{hr_contact}} immediately. {{company_name}} will not retaliate against employees for reporting safety concerns.

Workers' Compensation: Employees who are injured on the job are covered by workers' compensation insurance.`,
    variables: ['company_name', 'hr_contact'],
  },
  {
    id: 'sexual-harassment-training',
    category: 'Anti-Discrimination',
    name: 'Sexual Harassment Prevention Training',
    description: 'Required training policy for states mandating harassment prevention education.',
    required: false,
    stateRequired: ['CA', 'NY', 'IL', 'CT'],
    riskLevel: 'high',
    template: `SEXUAL HARASSMENT PREVENTION TRAINING

In accordance with applicable state law, {{company_name}} requires all employees to complete sexual harassment prevention training.

Requirements:
• All new employees must complete training within {{training_deadline_days}} days of hire
• All employees must complete refresher training annually
• Supervisors and managers must complete additional supervisory-level training

{{company_name}} will provide this training at no cost to employees and will track completion records. Failure to complete required training may result in disciplinary action.`,
    variables: ['company_name', 'training_deadline_days'],
  },
  {
    id: 'meal-break',
    category: 'Compensation & Benefits',
    name: 'Meal & Rest Break Policy',
    description: 'Meal and rest break requirements — required in several states.',
    required: false,
    stateRequired: ['CA', 'IL'],
    riskLevel: 'high',
    template: `MEAL AND REST BREAKS

{{company_name}} provides meal and rest breaks in accordance with applicable law.

Meal Breaks: Non-exempt employees working more than {{meal_break_threshold}} hours in a shift are entitled to an unpaid meal break of at least {{meal_break_minutes}} minutes. Meal breaks should be taken no later than the end of the 5th hour of work.

Rest Breaks: Non-exempt employees are entitled to a paid {{rest_break_minutes}}-minute rest break for every 4 hours worked.

Employees who are unable to take required breaks must notify their supervisor immediately. {{company_name}} does not permit supervisors to discourage or prevent employees from taking breaks.`,
    variables: ['company_name', 'meal_break_threshold', 'meal_break_minutes', 'rest_break_minutes'],
  },
  {
    id: 'termination-procedures',
    category: 'Termination & Separation',
    name: 'Termination & Final Pay',
    description: 'Procedures for voluntary and involuntary separation.',
    required: true,
    riskLevel: 'high',
    template: `TERMINATION AND FINAL PAY

Voluntary Resignation: Employees who wish to resign are requested to provide at least {{notice_period}} weeks written notice to their supervisor. While notice is appreciated, employment remains at-will.

Involuntary Termination: {{company_name}} reserves the right to terminate employment at any time, with or without cause, with or without notice.

Final Pay: Upon separation, employees will receive their final paycheck in accordance with applicable state law, including payment for all hours worked and any accrued, unused PTO.

Return of Property: Departing employees must return all company property, including keys, badges, equipment, and documents, on or before their last day.

Exit Interview: {{company_name}} may conduct an exit interview to discuss the employee's experience and gather feedback.`,
    variables: ['company_name', 'notice_period'],
  },
  {
    id: 'pay-transparency',
    category: 'Compensation & Benefits',
    name: 'Pay Transparency',
    description: 'Required in several states — employees may discuss wages freely.',
    required: false,
    stateRequired: ['CA', 'NY', 'CO', 'IL', 'WA'],
    riskLevel: 'high',
    template: `PAY TRANSPARENCY

{{company_name}} complies with all applicable pay transparency laws. Employees have the right to discuss their wages and compensation with other employees without fear of retaliation.

{{company_name}} will not:
• Prohibit or discourage employees from discussing pay
• Take adverse action against employees who discuss or inquire about wages
• Require employees to sign agreements waiving their right to discuss compensation

Job Postings: In accordance with applicable law, {{company_name}} includes salary ranges in job postings for positions available in jurisdictions requiring pay transparency.`,
    variables: ['company_name'],
  },
]

// Intelligence: Compliance gap analysis
export interface ComplianceGap {
  policyId: string
  policyName: string
  reason: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  consequence: string
  estimatedFine?: string
}

export function analyzeComplianceGaps(
  selectedPolicies: string[],
  state: string,
  employeeCount: number
): ComplianceGap[] {
  const gaps: ComplianceGap[] = []

  for (const policy of POLICY_TEMPLATES) {
    if (selectedPolicies.includes(policy.id)) continue

    // Check if federally required
    if (policy.required) {
      gaps.push({
        policyId: policy.id,
        policyName: policy.name,
        reason: 'Federally required policy missing from your handbook',
        riskLevel: 'critical',
        consequence: 'Federal compliance violation — potential lawsuits, EEOC complaints, OSHA fines',
        estimatedFine: '$10,000 - $500,000+',
      })
      continue
    }

    // Check state requirements
    if (policy.stateRequired?.includes(state)) {
      gaps.push({
        policyId: policy.id,
        policyName: policy.name,
        reason: `Required by ${state} state law`,
        riskLevel: 'high',
        consequence: `State compliance violation — penalties from ${state} labor department`,
        estimatedFine: '$1,000 - $50,000',
      })
      continue
    }

    // FMLA threshold
    if (policy.id === 'fmla-leave' && employeeCount >= 50) {
      gaps.push({
        policyId: policy.id,
        policyName: policy.name,
        reason: 'FMLA applies to employers with 50+ employees',
        riskLevel: 'high',
        consequence: 'Federal FMLA violation — employee lawsuits, back pay, damages',
        estimatedFine: '$50,000+',
      })
    }
  }

  return gaps
}

// Intelligence: Handbook strength score
export function calculateHandbookScore(
  selectedPolicies: string[],
  state: string,
  employeeCount: number
): { score: number; grade: string; breakdown: Record<string, number> } {
  const gaps = analyzeComplianceGaps(selectedPolicies, state, employeeCount)
  
  const totalPolicies = POLICY_TEMPLATES.length
  const coveragePercent = (selectedPolicies.length / totalPolicies) * 100
  
  // Score components
  const criticalGaps = gaps.filter(g => g.riskLevel === 'critical').length
  const highGaps = gaps.filter(g => g.riskLevel === 'high').length
  
  let score = 100
  score -= criticalGaps * 20  // Each critical gap = -20
  score -= highGaps * 10      // Each high gap = -10
  score -= (totalPolicies - selectedPolicies.length) * 2  // Missing optional = -2 each
  score = Math.max(0, Math.min(100, score))

  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F'

  return {
    score,
    grade,
    breakdown: {
      coverage: Math.round(coveragePercent),
      criticalGaps,
      highGaps,
      totalPolicies: selectedPolicies.length,
    }
  }
}

// Intelligence: Estimated legal exposure
export function calculateLegalExposure(gaps: ComplianceGap[]): {
  minExposure: number
  maxExposure: number
  highestRisk: string
} {
  let min = 0, max = 0
  let highestRisk = 'None'

  for (const gap of gaps) {
    if (gap.estimatedFine) {
      const match = gap.estimatedFine.match(/\$([\d,]+)\s*-\s*\$([\d,]+)/);
      if (match) {
        min += parseInt(match[1].replace(/,/g, ''))
        max += parseInt(match[2].replace(/,/g, ''))
      }
    }
    if (gap.riskLevel === 'critical') highestRisk = gap.policyName
  }

  return { minExposure: min, maxExposure: max, highestRisk }
}

// Generate the full handbook document
export function generateHandbook(
  selectedPolicies: string[],
  variables: Record<string, string>,
  state: string,
  employeeCount: number
): string {
  const policies = POLICY_TEMPLATES.filter(p => selectedPolicies.includes(p.id))
  const score = calculateHandbookScore(selectedPolicies, state, employeeCount)
  const now = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  let doc = `${'='.repeat(60)}
EMPLOYEE HANDBOOK
${variables.company_name || 'Your Company'}
${'='.repeat(60)}

Effective Date: ${now}
Handbook Score: ${score.grade} (${score.score}/100)
State: ${state}
Policies: ${policies.length} of ${POLICY_TEMPLATES.length}

${'='.repeat(60)}

TABLE OF CONTENTS
${'-'.repeat(40)}
${policies.map((p, i) => `${i + 1}. ${p.name}`).join('\n')}

${'='.repeat(60)}

IMPORTANT NOTICE

This employee handbook is not a contract of employment. It is a 
summary of {{company_name}}'s policies and procedures. 
{{company_name}} reserves the right to modify, revoke, suspend, 
or change any policy at any time, with or without notice.

Receipt of this handbook does not guarantee employment for any 
specific period of time.

${'='.repeat(60)}

`

  // Group policies by category
  const byCategory: Record<string, PolicyTemplate[]> = {}
  for (const p of policies) {
    if (!byCategory[p.category]) byCategory[p.category] = []
    byCategory[p.category].push(p)
  }

  for (const [category, catPolicies] of Object.entries(byCategory)) {
    doc += `\n${'─'.repeat(60)}\nSECTION: ${category.toUpperCase()}\n${'─'.repeat(60)}\n\n`
    for (const policy of catPolicies) {
      let text = policy.template
      for (const [key, val] of Object.entries(variables)) {
        text = text.replaceAll(`{{${key}}}`, val || `[${key}]`)
      }
      doc += text + '\n\n'
    }
  }

  doc += `\n${'='.repeat(60)}
ACKNOWLEDGMENT

I, __________________________, acknowledge that I have received and 
read the ${variables.company_name || 'Company'} Employee Handbook. 
I understand that the policies described herein are guidelines and 
that the company reserves the right to modify or discontinue any 
policy at any time.

I understand that my employment is at-will and that either I or 
${variables.company_name || 'the Company'} may terminate the employment 
relationship at any time, with or without cause.

Employee Signature: __________________________ Date: __________

Printed Name: __________________________

${'='.repeat(60)}
Generated by PolicyDraft | ${now}
`

  return doc
}
