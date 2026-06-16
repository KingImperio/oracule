'use client'

import { useState } from 'react'
import useScoper from '../hooks/useScoper'

const steps = [
  {
    question: 'What are you building?',
    subtext: 'Describe it in plain language. No technical jargon required.',
    key: 'step1',
    lines: 5,
    placeholder: 'A web app for...',
  },
  {
    question: 'Who is it for?',
    subtext: 'Who are the primary users or customers?',
    key: 'step2',
    lines: 3,
    placeholder: 'Small business owners, designers, remote teams...',
  },
  {
    question: 'What is the one thing it must do well?',
    subtext: 'The single most important function or experience.',
    key: 'step3',
    lines: 3,
    placeholder: 'The core feature that defines the product...',
  },
  {
    question: 'Design status',
    subtext: 'Where are you with visuals and layout?',
    key: 'step4',
    options: [
      'I have designs ready (Figma or similar)',
      'I have rough sketches or references',
      'Starting from scratch',
      'I need design and development both',
    ],
  },
  {
    question: 'Timeline and budget',
    subtext: 'Rough estimates help scope the right approach.',
    key: 'step5',
    timeline: [
      'As soon as possible',
      '2-4 weeks',
      '1-2 months',
      '3-6 months',
      'Flexible / not sure yet',
    ],
    budget: [
      'Under $500',
      '$500-$1,500',
      '$1,500-$5,000',
      '$5,000-$15,000',
      '$15,000+',
      "Let's discuss after scoping",
    ],
  },
]

function isStepValid(currentStep, answers) {
  if (currentStep <= 3) return answers[`step${currentStep}`]?.trim().length > 0
  if (currentStep === 4) return answers.step4?.length > 0
  if (currentStep === 5) return answers.step5.timeline.length > 0 || answers.step5.budget.length > 0
  return true
}

export default function Scoper() {
  const { currentStep, answers, status, brief, error, setAnswer, nextStep, prevStep, submitScoper, reset } = useScoper()
  const [phase, setPhase] = useState('intro')

  const handleGetStarted = () => setPhase('active')

  const handleSubmit = async () => {
    await submitScoper()
  }

  const handleReset = () => {
    reset()
    setPhase('intro')
  }

  const progressPercent = ((currentStep - 1) / 4) * 100

  const formatBriefForEmail = () => {
    if (!brief) return ''
    return [
      'PROJECT BRIEF',
      '',
      `Project Overview: ${brief.project_overview}`,
      '',
      `Recommended Approach: ${brief.recommended_approach}`,
      '',
      `Tech Stack: ${brief.tech_stack?.join(', ')}`,
      '',
      'Phases:',
      ...(brief.phases?.map((p) => `  ${p.name} (${p.duration})\n    ${p.includes?.join('\n    ')}`) || []),
      '',
      'Open Questions:',
      ...(brief.open_questions?.map((q) => `  - ${q}`) || []),
      '',
      `Suggested First Step: ${brief.first_step}`,
      '',
      `Complexity: ${brief.complexity}`,
      `Budget Fit: ${brief.budget_fit}`,
    ].join('\n')
  }

  const renderInput = () => {
    const step = steps[currentStep - 1]

    if (step.lines) {
      return (
        <textarea
          value={answers[step.key] || ''}
          onChange={(e) => setAnswer(step.key, e.target.value)}
          placeholder={step.placeholder}
          rows={step.lines}
          className="w-full bg-surface-overlay border border-surface-border rounded-lg p-4 text-sm text-text-primary font-primary resize-none focus:outline-none focus:border-accent transition-colors"
        />
      )
    }

    if (step.options) {
      return (
        <div className="flex flex-col gap-3">
          {step.options.map((opt) => (
            <label
              key={opt}
              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors text-sm font-primary ${
                answers.step4 === opt
                  ? 'border-accent bg-accent-dim'
                  : 'border-surface-border hover:border-accent/30'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  answers.step4 === opt ? 'border-accent' : 'border-text-faint'
                }`}
              >
                {answers.step4 === opt && <div className="w-2 h-2 rounded-full bg-accent" />}
              </div>
              <span className="text-text-primary">{opt}</span>
            </label>
          ))}
        </div>
      )
    }

    if (step.timeline) {
      return (
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-xs text-text-muted mb-2 font-primary uppercase tracking-[0.05em]">Timeline</label>
            <select
              value={answers.step5.timeline}
              onChange={(e) => setAnswer('step5', { ...answers.step5, timeline: e.target.value })}
              className="w-full bg-surface-overlay border border-surface-border rounded-lg p-3 text-sm text-text-primary font-primary focus:outline-none focus:border-accent transition-colors"
            >
              <option value="">Select timeline</option>
              {step.timeline.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs text-text-muted mb-2 font-primary uppercase tracking-[0.05em]">Budget</label>
            <select
              value={answers.step5.budget}
              onChange={(e) => setAnswer('step5', { ...answers.step5, budget: e.target.value })}
              className="w-full bg-surface-overlay border border-surface-border rounded-lg p-3 text-sm text-text-primary font-primary focus:outline-none focus:border-accent transition-colors"
            >
              <option value="">Select budget</option>
              {step.budget.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>
      )
    }

    return null
  }

  return (
    <section id="scope" className="bg-surface-dark py-30 md:py-[120px] px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        {phase === 'intro' && (
          <div className="max-w-[640px] mx-auto text-center">
            <div className="text-accent-mid text-xs tracking-[0.08em] uppercase mb-4 font-primary">
              Start a Project
            </div>
            <h2 className="font-accent text-4xl md:text-5xl text-text-on-dark mb-6">
              Tell me what you are building.
            </h2>
            <p className="text-base text-text-on-dark/60 leading-relaxed font-primary mb-8 max-w-lg mx-auto">
              Answer five short questions and get a structured project brief with timeline and tech recommendations — instantly.
            </p>
            <button
              onClick={handleGetStarted}
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-text-on-dark text-xs uppercase tracking-[0.06em] rounded-lg hover:-translate-y-0.5 transition-all duration-200 font-primary"
            >
              Get Started →
            </button>
          </div>
        )}

        {phase === 'active' && status === 'idle' && (
          <div className="max-w-[600px] mx-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-text-on-dark/60 font-primary">
                Step {currentStep} of 5
              </span>
            </div>

            <div className="w-full h-[3px] bg-surface-dark/50 rounded mb-8">
              <div
                className="h-full bg-accent rounded transition-all duration-400"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="bg-surface-raised rounded-lg p-6">
              <h3 className="font-accent text-xl text-text-primary mb-1">
                {steps[currentStep - 1].question}
              </h3>
              <p className="text-sm text-text-muted mb-6 font-primary">
                {steps[currentStep - 1].subtext}
              </p>

              {renderInput()}

              <div className="flex justify-between items-center mt-6">
                {currentStep > 1 ? (
                  <button
                    onClick={prevStep}
                    className="text-sm text-text-primary hover:text-text-muted transition-colors font-primary"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 5 ? (
                  <button
                    onClick={nextStep}
                    disabled={!isStepValid(currentStep, answers)}
                    className="px-6 py-3 bg-accent text-text-on-dark text-xs uppercase tracking-[0.06em] rounded-lg hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-200 font-primary"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!isStepValid(currentStep, answers)}
                    className="px-6 py-3 bg-accent text-text-on-dark text-xs uppercase tracking-[0.06em] rounded-lg hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-200 font-primary"
                  >
                    Generate Brief →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {status === 'loading' && (
          <div className="max-w-[600px] mx-auto text-center">
            <div className="flex justify-center">
              <div className="w-[200px] h-[3px] bg-accent rounded animate-pulse" />
            </div>
            <p className="text-sm text-text-muted mt-6 font-primary">Building your project brief.</p>
          </div>
        )}

        {status === 'error' && (
          <div className="max-w-[600px] mx-auto text-center">
            <p className="text-sm text-red-400 font-primary">{error}</p>
            <button
              onClick={handleReset}
              className="mt-4 text-sm text-accent-mid hover:text-accent transition-colors font-primary"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'done' && brief && (
          <div className="max-w-[700px] mx-auto space-y-8">
            <div>
              <h3 className="font-accent text-xl text-text-on-dark mb-2">Project Overview</h3>
              <p className="text-[15px] text-text-on-dark/70 leading-relaxed font-primary">{brief.project_overview}</p>
            </div>

            <div>
              <h3 className="font-accent text-xl text-text-on-dark mb-2">Recommended Approach</h3>
              <p className="text-[15px] text-text-primary leading-relaxed font-primary">{brief.recommended_approach}</p>
            </div>

            {brief.tech_stack?.length > 0 && (
              <div>
                <h3 className="font-accent text-xl text-text-on-dark mb-3">Suggested Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {brief.tech_stack.map((tech) => (
                    <span key={tech} className="bg-accent-dim text-accent text-xs px-3 py-1.5 rounded font-primary">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {brief.phases?.length > 0 && (
              <div>
                <h3 className="font-accent text-xl text-text-on-dark mb-4">Estimated Phases</h3>
                <div className="space-y-4">
                  {brief.phases.map((phase, i) => (
                    <div key={i}>
                      <p className="font-medium text-text-on-dark font-primary">
                        {i + 1}. {phase.name}
                        <span className="text-sm text-text-muted font-primary ml-2">{phase.duration}</span>
                      </p>
                      <ul className="list-disc list-inside text-sm text-text-on-dark/70 mt-1 space-y-1 font-primary">
                        {phase.includes?.map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {brief.open_questions?.length > 0 && (
              <div>
                <h3 className="font-accent text-xl text-text-on-dark mb-2">Open Questions</h3>
                <ul className="list-disc list-inside text-sm text-text-on-dark/70 space-y-1 font-primary">
                  {brief.open_questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            {brief.first_step && (
              <div>
                <h3 className="font-accent text-xl text-text-on-dark mb-2">Suggested First Step</h3>
                <p className="text-[15px] text-text-on-dark font-primary">{brief.first_step}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <a
                href={`mailto:folaadam129@gmail.com?subject=Project Brief - ${answers.step1 || 'New Project'}&body=${encodeURIComponent(formatBriefForEmail())}`}
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-text-on-dark text-xs uppercase tracking-[0.06em] rounded-lg hover:-translate-y-0.5 transition-all duration-200 font-primary"
              >
                Send This Brief to Agbalaya Adam
              </a>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center justify-center px-8 py-4 border border-surface-border-dark text-text-on-dark/60 text-xs uppercase tracking-[0.06em] rounded-lg hover:text-text-on-dark transition-colors duration-200 font-primary"
              >
                Download as PDF
              </button>
            </div>

            <div className="text-center">
              <button
                onClick={handleReset}
                className="text-sm text-text-muted hover:text-text-on-dark transition-colors duration-200 font-primary"
              >
                Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
