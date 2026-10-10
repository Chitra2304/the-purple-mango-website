'use client'

import { useState, useRef } from 'react'

type FormState = 'idle' | 'submitting' | 'success'

export default function EventEnquiryForm() {
  const [state, setState] = useState<FormState>('idle')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'Destination Wedding',
    date: '',
    guestCount: '',
    message: '',
  })

  const formRef = useRef<HTMLFormElement>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('submitting')
    await new Promise((r) => setTimeout(r, 1000))
    setState('success')
  }

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      eventType: 'Destination Wedding',
      date: '',
      guestCount: '',
      message: '',
    })
    setState('idle')
  }

  if (state === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10 px-4 sm:px-6 gap-4 bg-white/5 rounded-2xl border border-white/10 animate-fade-in">
        <div className="w-12 h-12 rounded-full bg-gold/20 text-gold flex items-center justify-center">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <div className="max-w-md">
          <h3 className="font-playfair text-xl text-white font-normal mb-1">
            Enquiry Received
          </h3>
          <p className="font-montserrat text-xs sm:text-[13.5px] text-white/70 leading-relaxed font-light">
            Thank you, <strong className="text-white font-medium">{formData.name || 'valued guest'}</strong>.
            Our events desk will contact you regarding your{' '}
            <span className="text-gold-light">{formData.eventType}</span> within 24 hours.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <a
            href={`https://wa.me/919876543210?text=${encodeURIComponent(
              `Hi, I just submitted an enquiry for ${formData.eventType} at The Purple Mango Resort. Name: ${formData.name}, Estimated Guests: ${formData.guestCount || 'To be decided'}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-montserrat text-xs tracking-wider uppercase font-semibold bg-gold text-gold-dark px-6 py-3 rounded-xl hover:bg-gold-hover transition-colors"
          >
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="font-montserrat text-xs text-white/60 hover:text-white underline underline-offset-4 transition-colors py-1.5 px-3"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      aria-label="Event planning enquiry form"
      className="flex flex-col gap-4 text-left"
    >
      {/* Row 1: Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="event-name" className="block font-montserrat text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
            Your Name <span className="text-gold">*</span>
          </label>
          <input
            id="event-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            autoComplete="name"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors font-montserrat"
          />
        </div>

        <div>
          <label htmlFor="event-phone" className="block font-montserrat text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
            Phone / WhatsApp <span className="text-gold">*</span>
          </label>
          <input
            id="event-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            autoComplete="tel"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors font-montserrat"
          />
        </div>
      </div>

      {/* Row 2: Event Type + Preferred Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="event-type" className="block font-montserrat text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
            Event Type <span className="text-gold">*</span>
          </label>
          <select
            id="event-type"
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            className="w-full bg-[#46275C] border border-white/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors font-montserrat"
          >
            <option value="Destination Wedding" className="bg-purple-deep text-white">
              Destination Wedding
            </option>
            <option value="Family Celebration" className="bg-purple-deep text-white">
              Family Celebration or Anniversary
            </option>
            <option value="Corporate Outing" className="bg-purple-deep text-white">
              Corporate Outing or Retreat
            </option>
            <option value="Other Event" className="bg-purple-deep text-white">
              Other Gathering
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="event-date" className="block font-montserrat text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
            Estimated Date / Month
          </label>
          <input
            id="event-date"
            name="date"
            type="text"
            value={formData.date}
            onChange={handleChange}
            placeholder="e.g. November 2026"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors font-montserrat"
          />
        </div>
      </div>

      {/* Row 3: Guest Count */}
      <div>
        <label htmlFor="event-guests" className="block font-montserrat text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
          Approximate Guest Count
        </label>
        <input
          id="event-guests"
          name="guestCount"
          type="text"
          value={formData.guestCount}
          onChange={handleChange}
          placeholder="e.g. 80 guests (estimate)"
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors font-montserrat"
        />
      </div>

      {/* Row 4: Notes / Specific Requirements */}
      <div>
        <label htmlFor="event-message" className="block font-montserrat text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5">
          Notes or Special Requests <span className="text-white/50 text-[11px] font-normal lowercase">(optional)</span>
        </label>
        <textarea
          id="event-message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your plans, satvik/Jain food requirements, room needs, or timing."
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors font-montserrat resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        id="submit-event-enquiry-btn"
        type="submit"
        disabled={state === 'submitting'}
        className="mt-1 w-full bg-gold hover:bg-gold-hover text-gold-dark font-montserrat font-semibold text-xs sm:text-[13px] tracking-[0.12em] uppercase py-3.5 sm:py-4 rounded-xl shadow-btn hover:shadow-md transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed select-none flex items-center justify-center gap-2"
      >
        {state === 'submitting' ? (
          <>
            <svg className="w-4 h-4 animate-spin text-gold-dark" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <span>Submitting…</span>
          </>
        ) : (
          <span>Send Event Enquiry</span>
        )}
      </button>
    </form>
  )
}
