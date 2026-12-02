import { useState } from 'react'
import Reveal from './Reveal.jsx'
import BookingModal from './BookingModal.jsx'
import './FinalCta.css'

export default function FinalCta() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <section className="final-cta" id="contact">
      <Reveal className="container">
        <h2>Ready to Build Your AI-Native Enterprise?</h2>

        <p>
          Let's architect the intelligence, systems, and technology that will move your organization
          into the next era of enterprise operations.
        </p>

        <button
          type="button"
          className="btn btn--primary"
          aria-haspopup="dialog"
          onClick={() => setBookingOpen(true)}
        >
          Book an AI Discovery Session
        </button>
      </Reveal>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </section>
  )
}
