import { useEffect, useRef, useState } from 'react'
import './BookingModal.css'

const BOOKING_EMAIL = 'noventrix.solutions.bd@gmail.com'

// Web3Forms access key (get one free at https://web3forms.com by entering
// BOOKING_EMAIL — the key is emailed there). It is designed to be public, so
// it is safe to keep in front-end code. When set, Web3Forms is used;
// otherwise the form falls back to FormSubmit.
const WEB3FORMS_KEY = 'b2f51c47-38b7-4907-a6ed-d45b1db7af2c'

/** Sends the booking fields as an email. Throws if delivery fails. */
async function sendBooking({ subject, fields, honeypot }) {
  const useWeb3Forms = Boolean(WEB3FORMS_KEY)

  const body = useWeb3Forms
    ? {
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: 'Noventrix Website',
        replyto: fields.email,
        botcheck: honeypot,
        ...fields,
      }
    : { _subject: subject, _template: 'table', _captcha: 'false', _honey: honeypot, ...fields }

  const res = await fetch(
    useWeb3Forms ? 'https://api.web3forms.com/submit' : `https://formsubmit.co/ajax/${BOOKING_EMAIL}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    }
  )
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success === 'false' || data.success === false) {
    throw new Error(data.message || `HTTP ${res.status}`)
  }
}

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const EMPTY = { name: '', email: '', company: '', date: '', time: '', message: '' }

/**
 * Modal form that asks for a preferred date & time for an AI discovery
 * session and emails the request to the Noventrix inbox.
 */
export default function BookingModal({ open, onClose }) {
  const dialogRef = useRef(null)
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  // Sync the native <dialog> with the `open` prop.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      document.body.classList.add('is-locked')
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = () => {
    document.body.classList.remove('is-locked')
    if (status === 'sent') {
      setForm(EMPTY)
      setStatus('idle')
    }
    onClose()
  }

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown'

    try {
      await sendBooking({
        subject: `AI Discovery Session request — ${form.name} (${form.date} ${form.time})`,
        honeypot: e.target.elements._honey.value,
        fields: {
          Name: form.name,
          email: form.email, // used as the Reply-To address
          Company: form.company || '—',
          'Preferred date': form.date,
          'Preferred time': form.time,
          'Visitor time zone': timeZone,
          Notes: form.message || '—',
        },
      })
      setStatus('sent')
    } catch (err) {
      console.error('Booking request failed:', err)
      setStatus('error')
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="booking"
      aria-labelledby="booking-title"
      onClose={handleClose}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) closes it.
        if (e.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      <div className="booking__panel">
        <button
          type="button"
          className="booking__close"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>

        {status === 'sent' ? (
          <div className="booking__done" role="status">
            <h3 id="booking-title">Request received</h3>
            <p>
              Thanks, {form.name.split(' ')[0]}. We'll confirm your session for{' '}
              <strong>
                {form.date} at {form.time}
              </strong>{' '}
              by email shortly.
            </p>
            <button type="button" className="btn btn--primary" onClick={() => dialogRef.current?.close()}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="booking__form">
            <h3 id="booking-title">Book an AI Discovery Session</h3>
            <p className="booking__lead">Pick a date and time that suits you and we'll confirm by email.</p>

            <div className="booking__row">
              <label>
                Preferred date
                <input type="date" name="date" required min={todayISO()} value={form.date} onChange={update} />
              </label>
              <label>
                Preferred time
                <input type="time" name="time" required value={form.time} onChange={update} />
              </label>
            </div>

            <label>
              Full name
              <input type="text" name="name" required autoComplete="name" value={form.name} onChange={update} />
            </label>

            <label>
              Work email
              <input type="email" name="email" required autoComplete="email" value={form.email} onChange={update} />
            </label>

            <label>
              Company <span className="booking__optional">(optional)</span>
              <input type="text" name="company" autoComplete="organization" value={form.company} onChange={update} />
            </label>

            <label>
              What would you like to discuss? <span className="booking__optional">(optional)</span>
              <textarea name="message" rows="3" value={form.message} onChange={update} />
            </label>

            {/* Honeypot: hidden from people, bots fill it and FormSubmit drops the message */}
            <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="booking__honey" aria-hidden="true" />

            {status === 'error' && (
              <p className="booking__error" role="alert">
                Something went wrong sending your request. Please try again, or email us at{' '}
                <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>.
              </p>
            )}

            <button type="submit" className="btn btn--primary booking__submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Request Session'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}
