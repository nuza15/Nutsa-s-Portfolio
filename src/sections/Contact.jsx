import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Magnetic, Reveal, SplitWords, Spotlight, ease } from '../components/Motion'
import { Arrow } from '../components/Icons'
import Social from '../components/Social'
import { FORM_EMAIL } from '../data'

/** Input with a label that floats up when focused or filled. */
function Field({ id, label, textarea, ...props }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="group relative">
      <Tag
        id={id}
        name={id}
        placeholder=" "
        className="peer block w-full resize-none border-0 border-b border-line bg-transparent pb-3 pt-7 text-lg text-ivory outline-none transition-colors focus:border-transparent"
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-7 origin-left text-lg text-faint transition-all duration-300 peer-focus:top-0 peer-focus:scale-75 peer-focus:text-rose peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-rose-brand to-rose transition-transform duration-500 peer-focus:scale-x-100" />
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
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'Something went wrong. Please try again.')
      form.reset()
      setStatus('sent')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-night-2/60 py-28 sm:py-36">
      <div aria-hidden="true" className="absolute bottom-[-40%] left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-rose-brand/20 blur-[160px]" />

      <div className="section">
        <div className="mb-14 border-t border-line pt-6">
          <Reveal className="label" y={10}><span className="text-rose">04</span> Contact</Reveal>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SplitWords as="h2" text="Let’s *talk." className="text-[clamp(72px,13vw,200px)] leading-[0.9]" />
            <Reveal as="p" delay={0.2} className="mt-8 max-w-[38ch] text-lg text-muted">
              If you’d like to work together or just say hello, feel free to reach out!
            </Reveal>
            <Reveal delay={0.3}>
              <Social />
            </Reveal>
          </div>

          <Reveal delay={0.15} y={50}>
            <Spotlight className="p-7 sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    className="grid min-h-[400px] place-items-center text-center"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <div>
                      <motion.div
                        className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-rose text-night"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                      >
                        <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.4 }} />
                        </svg>
                      </motion.div>
                      <h3 className="text-5xl">Thank <em className="text-rose">you!</em></h3>
                      <p className="mt-3 text-muted">Your message is on its way. I’ll get back to you soon.</p>
                      <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm text-rose underline-offset-4 hover:underline">
                        Send another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} className="grid gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                    <input type="hidden" name="_subject" value="New message from your portfolio" />
                    <input type="hidden" name="_template" value="table" />
                    <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
                    <Field id="name" label="Your name" type="text" required autoComplete="name" />
                    <Field id="email" label="Your email" type="email" required autoComplete="email" />
                    <Field id="message" label="Your message" textarea rows={4} required />

                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.p
                          role="alert"
                          className="rounded-2xl border border-rose/30 bg-rose/10 px-4 py-3 text-sm text-rose"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto', x: [0, -8, 8, -4, 4, 0] }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <Magnetic className="justify-self-start">
                      <button className="btn btn-primary h-14 px-8 text-[15px] disabled:opacity-70" type="submit" disabled={status === 'sending'}>
                        <span>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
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
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
