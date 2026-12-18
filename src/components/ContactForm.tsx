import { useState, type FormEvent } from 'react';
import { Check, Copy, AlertCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  message: '',
};

const EVENT_TYPES = [
  'Wedding & Engagement',
  'Corporate Event / Conference',
  'Birthday / Anniversary Celebration',
  'Baby Shower / Theme Party',
  'Religious / Cultural Event',
  'Professional Photography',
  'Catering Services',
  'Other Special Occasion',
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ready' | 'submitted' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.eventType) nextErrors.eventType = 'Please select an event type.';
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a brief overview of your celebration.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (BRAND_CONFIG.contact.formEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(BRAND_CONFIG.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('submitted');
        setForm(INITIAL_STATE);
      } catch {
        setStatus('error');
      }
    } else {
      // Honest state: no backend endpoint configured yet; validate and prepare summary.
      setStatus('ready');
    }
  };

  const formattedSummary = `TT Events & Marketing — Event Enquiry
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Event Type: ${form.eventType}
Preferred Date: ${form.eventDate || 'Flexible / Not specified'}
Estimated Guests: ${form.guestCount || 'Not specified'}
Message: ${form.message}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full bg-[#F7F1E8] border px-4 py-3 text-sm text-[#282126] placeholder:text-[#5C5258]/60 focus:outline-none focus:border-[#3B071D] transition-colors ${
      hasError ? 'border-[#64152F]' : 'border-[#C5A46D]/45'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
            Full Name <span className="text-[#64152F]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className={inputClass(errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-xs text-[#64152F]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
            Email Address <span className="text-[#64152F]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-[#64152F]">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
            Phone Number <span className="text-[#64152F]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Your phone number"
            className={inputClass(errors.phone)}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-[#64152F]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="eventType" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
            Event Type <span className="text-[#64152F]">*</span>
          </label>
          <select
            id="eventType"
            name="eventType"
            required
            value={form.eventType}
            onChange={(e) => setForm({ ...form, eventType: e.target.value })}
            className={inputClass(errors.eventType)}
          >
            <option value="">Select celebration type</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && <p className="mt-1.5 text-xs text-[#64152F]">{errors.eventType}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="eventDate" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
            Preferred Event Date
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={form.eventDate}
            onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            className={inputClass()}
          />
        </div>

        <div>
          <label htmlFor="guestCount" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
            Estimated Guest Count
          </label>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min="1"
            value={form.guestCount}
            onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
            placeholder="e.g. 250"
            className={inputClass()}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium tracking-[0.16em] uppercase text-[#3B071D] mb-2">
          Tell Us About Your Celebration <span className="text-[#64152F]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share your vision, venue preferences, or services you are looking for..."
          className={inputClass(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-[#64152F]">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto px-10 py-4 bg-[#3B071D] text-[#F7F1E8] text-xs font-semibold tracking-[0.22em] uppercase hover:bg-[#64152F] transition-colors duration-300 disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending Enquiry...' : 'Submit Event Enquiry'}
      </button>

      {/* Honest Submission / Ready States */}
      {status === 'submitted' && (
        <div
          role="status"
          className="p-5 bg-[#E7DCCB] border border-[#C5A46D] text-sm text-[#282126]"
        >
          Thank you for reaching out to TT Events &amp; Marketing. Your enquiry has been
          received and our team will respond shortly.
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="p-5 bg-[#3B071D]/10 border border-[#64152F] text-sm text-[#3B071D] flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            We could not send your enquiry right now. Please try again or reach out using
            our direct contact details.
          </span>
        </div>
      )}

      {status === 'ready' && (
        <div
          role="status"
          className="p-6 bg-[#E7DCCB]/70 border border-[#C5A46D] text-sm text-[#282126] space-y-3"
        >
          <p className="font-medium text-[#3B071D]">
            Enquiry Ready to Send
          </p>
          <p className="text-[#5C5258] leading-relaxed">
            Your enquiry details have been validated. Send them directly via email to{' '}
            <span className="font-medium text-[#3B071D]">{BRAND_CONFIG.contact.email}</span>{' '}
            or copy the formatted summary below:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${BRAND_CONFIG.contact.email}?subject=${encodeURIComponent(
                `Event Enquiry: ${form.eventType} — ${form.name}`
              )}&body=${encodeURIComponent(formattedSummary)}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#3B071D] text-[#F7F1E8] text-xs tracking-[0.16em] uppercase hover:bg-[#64152F] transition-colors"
            >
              Send via Email App
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#3B071D] text-[#3B071D] text-xs tracking-[0.16em] uppercase hover:bg-[#3B071D] hover:text-[#F7F1E8] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Enquiry Summary' : 'Copy Enquiry Summary'}</span>
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

