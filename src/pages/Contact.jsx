import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AnimatedHeading, Magnetic, Reveal, Tilt, ease } from '../components/Motion'
import { Arrow } from '../components/Icons'
import Social from '../components/Social'
import { FORM_EMAIL } from '../data'

function Field({ id, label, textarea, ...props }) {
  const [focused, setFocused] = useState(false)
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="relative">
      <motion.label
        htmlFor={id}
        className="mb-1.5 block text-xs uppercase tracking-[.16em]"
        animate={{ color: focused ? 'var(--color-rose)' : 'var(--color-muted)', x: focused ? 4 : 0 }}
      >
        {label}
      </motion.label>
      <Tag
        id={id}
        name={id}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full resize-y border-0 border-b border-line bg-transparent py-2.5 text-ink outline-none placeholder:text-placeholder"
        {...props}
      />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-rose"
        initial={false}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.45, ease }}
      />
    </div>
  )
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data._honey) return
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${FORM_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'Something went wrong.')
      form.reset()
      setStatus('sent')
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setStatus('error')
    }
  }

  return (
    <div className="grid items-start gap-10 md:grid-cols-[1fr_1.1fr] md:gap-[72px]">
      <header>
        <Reveal as="p" className="eyebrow" y={12}>Contact</Reveal>
        <AnimatedHeading className="text-[clamp(48px,7vw,84px)]" parts={[['Let’s'], ['talk.', true]]} />
        <Reveal as="p" delay={0.35} className="mt-6 max-w-[54ch] text-[19px] text-muted">
          If you’d like to work together or just say hello, feel free to reach out!
        </Reveal>
        <Social delay={0.5} />
        <motion.div
          aria-hidden="true"
          className="mt-12 hidden font-serif text-[120px] leading-none text-rose/20 md:block"
          animate={{ rotate: [0, 8, -6, 0], y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✉
        </motion.div>
      </header>

      <Reveal delay={0.3} y={40}>
        <Tilt max={3}>
          <div className="card relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  className="grid min-h-[420px] place-items-center text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <div>
                    <motion.div
                      className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-rose text-white"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                    >
                      <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.4 }} />
                      </svg>
                    </motion.div>
                    <h2 className="text-4xl">Thank <em>you!</em></h2>
                    <p className="mt-3 text-muted">Your message is on its way. I’ll get back to you soon.</p>
                    <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm uppercase tracking-[.12em] text-rose underline-offset-4 hover:underline">
                      Send another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  className="grid gap-[26px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <input type="hidden" name="_subject" value="New message from your portfolio" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
                  <Field id="name" label="Name" type="text" placeholder="Your Name" required />
                  <Field id="email" label="Email" type="email" placeholder="Your Email" required />
                  <Field id="message" label="Message" textarea rows={5} placeholder="Your Message" required />

                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.p
                        role="alert"
                        className="rounded-xl bg-rose-soft/60 px-4 py-3 text-sm text-rose-deep"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto', x: [0, -8, 8, -4, 4, 0] }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <Magnetic className="mt-2 justify-self-start">
                    <button className="btn disabled:opacity-70" type="submit" disabled={status === 'sending'}>
                      <span>{status === 'sending' ? 'Sending…' : 'Send Message'}</span>
                      {status === 'sending' ? (
                        <motion.span
                          className="block size-4 rounded-full border-2 border-current border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        />
                      ) : (
                        <Arrow />
                      )}
                    </button>
                  </Magnetic>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Tilt>
      </Reveal>
    </div>
  )
}
