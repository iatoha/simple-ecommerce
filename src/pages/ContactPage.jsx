import { useState } from 'react';
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  function validate() {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedRecord({ ...formData });
    setFormData(INITIAL_CONTACT);
  }

  return (
    <div className="bg-base-100">
      <section className="border-b border-base-300 bg-cream py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Client Concierge
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            Have questions about sizing, orders, or styling advice? Send us a note below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Contact details */}
          <div className="space-y-6 rounded-2xl border border-base-300 bg-cream/60 p-6">
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Visit Or Reach Out
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              Our style advisors are available Monday through Saturday to help with sizing
              recommendations and Cash on Delivery inquiries.
            </p>

            <ul className="space-y-4 text-sm text-charcoal">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                <span>Dhaka,Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="h-4 w-4 shrink-0 text-olive" />
                <span>+8801234567890</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="h-4 w-4 shrink-0 text-olive" />
                <span>care@menzhub.example</span>
              </li>
              <li className="flex items-center gap-3">
                <FiClock className="h-4 w-4 shrink-0 text-olive" />
                <span>Mon &ndash; Sat: 9:00 AM &ndash; 7:00 PM EST</span>
              </li>
            </ul>

            <div className="rounded-xl border border-base-300 bg-base-100 p-4 text-xs text-neutral-600">
              <strong>Demo Note:</strong> This is a frontend-only e-commerce showcase. Form
              submissions validate client-side and display immediate confirmation without
              sending data to an external server.
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-8 lg:col-span-2">
            {submittedRecord && (
              <div className="mb-6 rounded-xl border border-success/30 bg-success/10 p-4 text-sm text-charcoal">
                <div className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <div>
                    <p className="font-semibold">
                      Message Received (Frontend Demonstration)
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Thank you, {submittedRecord.name}. Your inquiry regarding &ldquo;
                      {submittedRecord.subject}&rdquo; has been logged locally for this
                      session.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-error">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-error">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Sizing question, order inquiry, styling..."
                  className="input input-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-error">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you today?"
                  className="textarea textarea-bordered w-full border-base-300 bg-cream/30 text-charcoal focus:border-charcoal focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-error">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn border-0 bg-charcoal px-8 text-white hover:bg-neutral-800"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
