import { useState } from 'react'
import { contact, links } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

const inputClass =
  'mt-2.5 w-full rounded-2xl border border-white/[0.09] bg-zinc-950/45 px-4 py-3.5 text-sm text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] outline-none transition duration-200 placeholder:text-zinc-600 hover:border-white/[0.16] hover:bg-zinc-950/55 focus:border-purple-400/50 focus:bg-zinc-950/70 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.14)] focus-visible:ring-2 focus-visible:ring-purple-400/55 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:px-5 sm:py-4'

function IconGitHub({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function IconLinkedIn({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function IconYouTube({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'GitHub', href: links.github, Icon: IconGitHub },
  { label: 'LinkedIn', href: links.linkedin, Icon: IconLinkedIn },
  { label: 'YouTube', href: links.youtube, Icon: IconYouTube },
]

/**
 * Contact — premium glass panel, animated ambient glow, modern inputs, social row.
 */
export function Contact() {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(contact.emailDisplay)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'website'}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${contact.emailDisplay}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="contact-bg-orb contact-bg-orb--1" />
        <div className="contact-bg-orb contact-bg-orb--2" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-transparent to-zinc-950/90" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Contact"
          title={contact.title}
          subtitle={contact.subtitle}
          className="mb-14 sm:mb-16"
        />

        <div className="motion-safe:animate-fade-in-up relative rounded-[1.5rem] p-[1px] shadow-[0_24px_80px_-28px_rgba(88,28,135,0.45)] [background:linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(168,85,247,0.35)_42%,rgba(99,102,241,0.12)_72%,transparent_100%)]">
          <div className="relative overflow-hidden rounded-[1.45rem] border border-white/[0.08] bg-zinc-950/65 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-purple-500/15 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-violet-600/10 blur-3xl"
              aria-hidden
            />

            <div className="relative grid gap-12 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-14 lg:p-10 xl:gap-16">
              <aside className="flex flex-col justify-between gap-10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/90">
                    Direct
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Email first
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
                    For formal introductions, collabs, or detailed briefs—copy my address or compose below.
                  </p>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center">
                    <a
                      href={`mailto:${contact.emailDisplay}`}
                      className="group block min-w-0 break-all text-lg font-medium tracking-tight text-white transition hover:text-purple-200"
                    >
                      {contact.emailDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="shrink-0 rounded-full border border-white/[0.12] bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-zinc-100 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-400/35 hover:bg-white/[0.1] hover:shadow-[0_8px_28px_-12px_rgba(124,58,237,0.35)] active:translate-y-0"
                    >
                      {copied ? 'Copied' : 'Copy email'}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/90">
                    Social
                  </p>
                  <p className="mt-2 text-sm text-zinc-500">Connect on your preferred platform.</p>
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {socialLinks.map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={label}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-zinc-300 transition duration-200 hover:-translate-y-1 hover:border-purple-400/30 hover:bg-white/[0.09] hover:text-white hover:shadow-[0_12px_32px_-14px_rgba(88,28,135,0.45)] sm:h-11 sm:w-11"
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#creator"
                    className="mt-6 inline-flex text-sm font-medium text-purple-300/95 underline-offset-4 transition hover:text-purple-200 hover:underline"
                  >
                    YouTube channels →
                  </a>
                </div>
              </aside>

              <form
                className="flex flex-col gap-6 border-white/[0.06] lg:gap-7 lg:border-l lg:pl-10 xl:pl-14"
                onSubmit={handleSubmit}
              >
                <div className="grid gap-6 sm:grid-cols-2 sm:gap-5 lg:gap-6">
                  <div className="sm:col-span-1">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Your email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className={`${inputClass} min-h-[8.5rem] resize-y`}
                    placeholder="Project scope, timeline, or how I can help…"
                  />
                </div>

                <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_12px_40px_-16px_rgba(109,40,217,0.55)] ring-1 ring-white/10 transition duration-200 hover:-translate-y-0.5 hover:from-purple-500 hover:via-violet-500 hover:to-purple-500 hover:shadow-[0_16px_48px_-14px_rgba(124,58,237,0.5)] active:translate-y-0 sm:w-auto"
                  >
                    Open in email app
                  </button>
                  <p className="text-center text-xs leading-relaxed text-zinc-600 sm:max-w-[14rem] sm:text-right">
                    Opens your mail client with this message prefilled—no server storage.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
