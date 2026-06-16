import { useState, useCallback } from 'react'

export default function useScoper() {
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState({
    step1: '',
    step2: '',
    step3: '',
    step4: '',
    step5: { timeline: '', budget: '' },
  })
  const [status, setStatus] = useState('idle')
  const [brief, setBrief] = useState(null)
  const [error, setError] = useState(null)

  const setAnswer = useCallback((step, value) => {
    setAnswers((prev) => ({ ...prev, [step]: value }))
  }, [])

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, 5))
  }, [])

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }, [])

  const submitScoper = useCallback(async () => {
    setStatus('loading')
    setError(null)

    try {
      const res = await fetch('/api/scope', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(answers),
      })

      const data = await res.json()

      if (data.error) {
        setError(data.error)
        setStatus('error')
      } else {
        setBrief(data.brief)
        setStatus('done')
      }
    } catch (err) {
      setError(err.message || 'Request failed')
      setStatus('error')
    }
  }, [answers])

  const reset = useCallback(() => {
    setCurrentStep(1)
    setAnswers({ step1: '', step2: '', step3: '', step4: '', step5: { timeline: '', budget: '' } })
    setStatus('idle')
    setBrief(null)
    setError(null)
  }, [])

  return {
    currentStep,
    answers,
    status,
    brief,
    error,
    setAnswer,
    nextStep,
    prevStep,
    submitScoper,
    reset,
  }
}
