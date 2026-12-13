
import { useState } from 'react'
import { ArrowLeft, Sparkles } from 'lucide-react'
import EnhancerInputForm from '../components/EnhancerInputForm'
import ImproverResultsPanel from '../components/ImproverResultsPanel'
import { SAMPLE_ENHANCER_INPUT } from '../data/enhancerData'

function AiEnhancerPage({ onBackToOverview }) {
  const [jobRole, setJobRole] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('Intermediate')
  const [originalBullet, setOriginalBullet] = useState('')
  const [targetJobDescription, setTargetJobDescription] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleLoadSample = () => {
    setJobRole(SAMPLE_ENHANCER_INPUT.jobRole)
    setExperienceLevel(SAMPLE_ENHANCER_INPUT.experienceLevel)
    setOriginalBullet(SAMPLE_ENHANCER_INPUT.originalBullet)
    setTargetJobDescription(SAMPLE_ENHANCER_INPUT.targetJobDescription)
    setErrorMessage('')
    setResult(null)
  }

  const handleReset = () => {
    setJobRole('')
    setExperienceLevel('Intermediate')
    setOriginalBullet('')
    setTargetJobDescription('')
    setErrorMessage('')
    setIsLoading(false)
    setResult(null)
  }

  const handleOriginalBulletChange = (value) => {
    setOriginalBullet(value)
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!jobRole.trim()) {
      setErrorMessage('Please enter your target job role.')
      return
    }

    if (!originalBullet.trim()) {
      setErrorMessage('Please enter your original resume bullet point.')
      return
    }

    setErrorMessage('')
    setResult(null)
    setIsLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/improve`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            jobRole: jobRole.trim(),
            experienceLevel,
            originalBullet: originalBullet.trim(),
            targetJobDescription: targetJobDescription.trim(),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        const detail = data.detail

        throw new Error(
          typeof detail === 'string'
            ? detail
            : detail?.[0]?.msg || 'Unable to improve your resume bullet.'
        )
      }

      if (!data.improvedBullet) {
        throw new Error('The AI returned an invalid response. Please try again.')
      }

      setResult(data)
    } catch (error) {
      console.error('ResumeCraft AI Error:', error)

      setErrorMessage(
        error.message ||
        'Unable to connect to the backend. Please check your server.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-emerald-sidebar/12 bg-emerald-card p-6 shadow-sm sm:p-8">
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-emerald-accent/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-accent/30 bg-emerald-accent/10 px-3 py-1 text-xs font-semibold text-emerald-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Resume Bullet Point Improver</span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-emerald-ink sm:text-3xl">
              Turn raw resume points into{' '}
              <span className="text-emerald-primary">
                recruiter-ready impact
              </span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-emerald-ink/75">
              Improve your resume bullet points using AI. Get stronger action
              verbs, relevant keywords, and a before-and-after comparison.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl border border-emerald-primary/20 bg-emerald-bg px-3.5 py-2 text-xs font-semibold text-emerald-primary">
              Groq AI Connected
            </span>

            {onBackToOverview && (
              <button
                type="button"
                onClick={onBackToOverview}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-sidebar/15 bg-emerald-card px-3.5 py-2 text-xs font-semibold text-emerald-ink transition-colors hover:border-emerald-primary/40 hover:text-emerald-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Overview</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <EnhancerInputForm
        jobRole={jobRole}
        onJobRoleChange={(value) => {
          setJobRole(value)
          setErrorMessage('')
        }}
        experienceLevel={experienceLevel}
        onExperienceLevelChange={setExperienceLevel}
        originalBullet={originalBullet}
        onOriginalBulletChange={handleOriginalBulletChange}
        targetJobDescription={targetJobDescription}
        onTargetJobDescriptionChange={setTargetJobDescription}
        errorMessage={errorMessage}
        isLoading={isLoading}
        onLoadSample={handleLoadSample}
        onReset={handleReset}
        onSubmit={handleSubmit}
      />

      <ImproverResultsPanel isLoading={isLoading} result={result} />
    </div>
  )
}

export default AiEnhancerPage

