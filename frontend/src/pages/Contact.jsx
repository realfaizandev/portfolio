import { CheckmarkCircle02Icon, Mail01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, Copy, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EASE_EDITORIAL } from '../animations/motionVariants'
import PageTransition from '../components/animations/PageTransition'
import Container from '../components/common/Container'
import SocialIcon from '../components/common/SocialIcon'
import SpotlightCard from '../components/ui/SpotlightCard'
import { PROFILE } from '../data/profile'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { cn } from '../utils/cn'

const PROJECT_SCOPES = [
  'Web Design & Dev',
  'Product UI/UX',
  'Creative Dev / Motion',
  'Design System',
  'Advisory / Audit',
]

const BUDGET_RANGES = ['< $5k', '$5k – $12k', '$12k – $25k', '$25k+']

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: '',
    email: '',
    scope: 'Web Design & Dev',
    budget: '$5k – $12k',
    message: '',
  })

  useDocumentMeta({
    title: `Contact — ${PROFILE.fullName}`,
    description: `Get in touch with ${PROFILE.fullName} for creative development, product design, and frontend engineering collaborations.`,
  })

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setLocalTime(formatted)
      } catch {
        setLocalTime('PKT')
      }
    }
    updateClock()
    const timer = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(timer)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please share your name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message = 'Tell me a little about your project (at least 12 characters).'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmitted(true)
  }

  return (
    <PageTransition>
      <section className="pb-16 pt-8 sm:pb-24 sm:pt-12">
        <Container>
          {/* Editorial Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-live" />
                <span>{PROFILE.availability}</span>
              </div>
              {localTime && (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3.5 py-1.5 text-xs text-muted">
                  <Clock className="h-3.5 w-3.5 text-accent-text" />
                  <span>Local studio time: {localTime}</span>
                </div>
              )}
            </div>

            <h1 className="text-[clamp(2.4rem,6.4vw,4.7rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink">
              Let&apos;s start a{' '}
              <span className="editorial-italic font-normal text-accent-text">conversation.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Whether you have a full product roadmap or an early concept sketch, send a quick brief
              below or reach out directly by email. I personally respond within 24 hours.
            </p>
          </div>

          {/* Two-Column Contact Layout */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12">
            {/* Left Column: Direct Email + Social Channels */}
            <div className="space-y-5 lg:col-span-5">
              <SpotlightCard className="p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-ink">
                    <HugeiconsIcon icon={Mail01Icon} size={20} strokeWidth={1.8} />
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
                    Direct Email
                  </span>
                </div>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-4 inline-flex min-h-[44px] items-center break-all text-xl font-medium tracking-[-0.02em] text-ink transition-colors hover:text-accent-text sm:text-2xl"
                >
                  {PROFILE.email}
                </a>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Best for project briefs, studio collaborations, and freelance availability.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-hairline bg-elevated px-4 text-xs font-medium text-ink transition-colors hover:border-strong hover:text-accent-text"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-live" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-muted" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-inverse px-4 text-xs font-medium text-inverse-ink transition-opacity hover:opacity-90"
                  >
                    <span>Open Mail App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SpotlightCard>

              {/* Social Links Grid */}
              <div className="space-y-3">
                <h2 className="px-1 text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                  Platforms & Profiles
                </h2>
                <div className="grid grid-cols-1 gap-2.5">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface p-4 transition-colors hover:border-strong hover:bg-elevated"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-elevated text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                          <SocialIcon platform={social.platform} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="text-sm font-medium text-ink">{social.name}</span>
                            <span className="text-xs text-faint">{social.handle}</span>
                          </div>
                          <p className="text-xs leading-relaxed text-muted">{social.description}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent-text" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Accessible Interactive Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-hairline bg-surface p-6 sm:rounded-[32px] sm:p-8 lg:p-10">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="flex min-h-[420px] flex-col items-center justify-center space-y-5 text-center"
                    >
                      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-ink">
                        <HugeiconsIcon icon={CheckmarkCircle02Icon} size={32} strokeWidth={1.8} />
                      </span>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-medium tracking-[-0.025em] text-ink sm:text-3xl">
                          Message received,{' '}
                          <span className="editorial-italic text-accent-text">{form.name}.</span>
                        </h2>
                        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted">
                          Thanks for reaching out regarding <strong>{form.scope}</strong>. I&apos;ll
                          review your note and reply to <strong>{form.email}</strong> within one
                          business day.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setForm({
                            name: '',
                            email: '',
                            scope: 'Web Design & Dev',
                            budget: '$5k – $12k',
                            message: '',
                          })
                        }}
                        className="rounded-full border border-hairline bg-elevated px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-strong"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      <div className="space-y-1">
                        <h2 className="text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                          Project Inquiry Brief
                        </h2>
                        <p className="text-xs text-muted sm:text-sm">
                          Share the essentials and I&apos;ll follow up with tailored ideas and timeline options.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <label htmlFor="contact-name" className="block text-xs font-medium text-ink">
                            Your Name <span className="text-accent-text">*</span>
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            value={form.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="Alex Mercer"
                            aria-invalid={Boolean(errors.name)}
                            className={cn(
                              'min-h-[46px] w-full rounded-xl border bg-canvas px-4 text-sm text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none',
                              errors.name ? 'border-red-400' : 'border-hairline',
                            )}
                          />
                          {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="contact-email" className="block text-xs font-medium text-ink">
                            Email Address <span className="text-accent-text">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            placeholder="alex@studio.com"
                            aria-invalid={Boolean(errors.email)}
                            className={cn(
                              'min-h-[46px] w-full rounded-xl border bg-canvas px-4 text-sm text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none',
                              errors.email ? 'border-red-400' : 'border-hairline',
                            )}
                          />
                          {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                        </div>
                      </div>

                      {/* Scope Selector */}
                      <fieldset className="space-y-2.5">
                        <legend className="text-xs font-medium text-ink">What are we building?</legend>
                        <div className="flex flex-wrap gap-2">
                          {PROJECT_SCOPES.map((scope) => {
                            const selected = form.scope === scope
                            return (
                              <button
                                key={scope}
                                type="button"
                                onClick={() => handleChange('scope', scope)}
                                aria-pressed={selected}
                                className={cn(
                                  'min-h-[44px] rounded-full border px-4 py-2 text-xs font-medium transition-colors',
                                  selected
                                    ? 'border-accent bg-accent text-accent-ink'
                                    : 'border-hairline bg-canvas text-muted hover:border-strong hover:text-ink',
                                )}
                              >
                                {scope}
                              </button>
                            )
                          })}
                        </div>
                      </fieldset>

                      {/* Budget Selector */}
                      <fieldset className="space-y-2.5">
                        <legend className="text-xs font-medium text-ink">Estimated Budget</legend>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {BUDGET_RANGES.map((range) => {
                            const selected = form.budget === range
                            return (
                              <button
                                key={range}
                                type="button"
                                onClick={() => handleChange('budget', range)}
                                aria-pressed={selected}
                                className={cn(
                                  'min-h-[44px] rounded-xl border px-3 py-2 text-xs font-medium transition-colors',
                                  selected
                                    ? 'border-strong bg-inverse text-inverse-ink'
                                    : 'border-hairline bg-canvas text-muted hover:border-strong hover:text-ink',
                                )}
                              >
                                {range}
                              </button>
                            )
                          })}
                        </div>
                      </fieldset>

                      {/* Project Message */}
                      <div className="space-y-1.5">
                        <label htmlFor="contact-message" className="block text-xs font-medium text-ink">
                          Project Details <span className="text-accent-text">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          placeholder="Tell me about your goals, target launch timeline, and any references you love..."
                          aria-invalid={Boolean(errors.message)}
                          className={cn(
                            'w-full resize-y rounded-xl border bg-canvas p-4 text-sm leading-relaxed text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none',
                            errors.message ? 'border-red-400' : 'border-hairline',
                          )}
                        />
                        {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
                      </div>

                      <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                        <p className="text-xs text-faint">
                          No spam or automated funnels — your message comes straight to me.
                        </p>

                        <button
                          type="submit"
                          className="group inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-inverse pl-6 pr-3 text-sm font-medium text-inverse-ink transition-opacity hover:opacity-95 sm:w-auto"
                        >
                          <span>Send Inquiry</span>
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:translate-x-0.5">
                            <Send className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  )
}
