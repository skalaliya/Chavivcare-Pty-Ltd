import React, { useRef, useState } from 'react';
import { AlertCircle, Clock, ExternalLink, Info, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getServiceCategories } from '../content/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { AppLink } from '../router/RouterContext';
import { submitContactEnquiry } from '../utils/contactSubmit';

interface FormErrors {
  name?: string;
  contactMethod?: string;
  privacyConsent?: string;
}

const callerRoleOptions = [
  'Participant',
  'Family member or carer',
  'Support coordinator',
  'Other',
];

function isValidPhoneOrEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.includes('@')) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 8;
}

export function ContactPage() {
  usePageMeta({
    title: `Contact ${siteConfig.brandName} | Call ${siteConfig.phoneDisplay}`,
    description: `Contact ${siteConfig.brandName} in ${siteConfig.officeSuburb} on ${siteConfig.phoneDisplay} to talk about disability support across ${siteConfig.serviceArea}.`,
  });

  const serviceCategories = getServiceCategories();
  const helpOptions = [...serviceCategories.map((c) => c.title), 'Not sure yet'];

  const [name, setName] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [callerRole, setCallerRole] = useState('');
  const [helpTopic, setHelpTopic] = useState('');
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'not-connected' | 'connected'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const statusNoticeRef = useRef<HTMLDivElement>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!contactMethod.trim()) {
      nextErrors.contactMethod = 'Please enter a phone number or email address so we can reach you.';
    } else if (!isValidPhoneOrEmail(contactMethod)) {
      nextErrors.contactMethod =
        'Please enter a valid phone number (at least 8 digits) or email address.';
    }

    if (!privacyConsent) {
      nextErrors.privacyConsent =
        'Please tick the box to confirm you agree with our Privacy page.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus('idle');

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      window.setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 20);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitContactEnquiry({
        name: name.trim(),
        contactMethod: contactMethod.trim(),
        callerRole,
        helpTopic,
        message: message.trim(),
        privacyConsent,
      });

      if (result.connected) {
        setSubmitStatus('connected');
      } else {
        setSubmitStatus('not-connected');
      }
      window.setTimeout(() => {
        statusNoticeRef.current?.focus();
      }, 20);
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorList = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as Array<
    [keyof FormErrors, string]
  >;

  return (
    <div className="bg-[#FFFBF5] py-12 md:py-16">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* Page heading */}
        <div className="max-w-[68ch]">
          <h1 className="text-[2.125rem] sm:text-[2.75rem] font-bold leading-[1.15] tracking-tight text-[#491974]">
            Contact us
          </h1>
          <p className="mt-4 text-[1.1875rem] leading-[1.6] text-[#2A1140]">
            The quickest way to reach us is by phone. We are happy to answer questions and talk through the support you need.
          </p>
        </div>

        {/* Emergency notice */}
        <div
          role="note"
          className="mt-6 max-w-[760px] rounded-[20px] border border-[#D9C9E8] bg-[#F4EDFA] px-6 py-4 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 mt-1 shrink-0 text-[#5E268B]" strokeWidth={2} aria-hidden="true" />
          <p className="text-[1.0625rem] font-medium text-[#2A1140]">
            {siteConfig.emergencyNotice}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Phone first, then address, hours, service area */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Phone Card */}
            <section
              aria-labelledby="contact-phone-heading"
              className="bg-white rounded-[20px] border border-[#E3D8EE] p-7"
            >
              <h2
                id="contact-phone-heading"
                className="text-[1.25rem] font-bold text-[#491974]"
              >
                Call us
              </h2>
              <p className="mt-2 text-[1.0625rem] text-[#5B4B6B]">
                Tap below to call us directly.
              </p>

              <a
                href={siteConfig.phoneHref}
                className="mt-5 inline-flex items-center justify-center gap-3 w-full min-h-[56px] px-6 py-3.5 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-bold text-[1.375rem] tracking-tight transition-colors"
              >
                <Phone className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>

              {siteConfig.email && (
                <div className="mt-5 pt-5 border-t border-[#EFE7F6]">
                  <p className="text-[0.9375rem] font-medium text-[#5B4B6B]">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-[1.0625rem] font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4 break-all"
                  >
                    <Mail className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
              )}
            </section>

            {/* Office, hours and service area */}
            <section
              aria-labelledby="contact-details-heading"
              className="bg-white rounded-[20px] border border-[#E3D8EE] p-7 space-y-6"
            >
              <h2 id="contact-details-heading" className="sr-only">
                Office details and hours
              </h2>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-6 h-6 mt-0.5 shrink-0 text-[#028D98]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className="text-[1.125rem] font-bold text-[#491974]">Office address</h3>
                  <p className="mt-1 text-[1.0625rem] leading-[1.55] text-[#2A1140]">
                    {siteConfig.officeAddress}
                  </p>
                  <a
                    href={siteConfig.officeMapSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 min-h-[44px] text-[1rem] font-semibold text-[#0B6B74] hover:text-[#491974] underline underline-offset-4 transition-colors"
                  >
                    <span>Open address in maps</span>
                    <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#EFE7F6] flex items-start gap-3.5">
                <Clock className="w-6 h-6 mt-0.5 shrink-0 text-[#028D98]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className="text-[1.125rem] font-bold text-[#491974]">Hours</h3>
                  <p className="mt-1 text-[1.0625rem] leading-[1.55] text-[#2A1140]">
                    {siteConfig.openingHours}.
                  </p>
                  <p className="mt-2 text-[1.0625rem] leading-[1.55] text-[#2A1140]">
                    Please call before you visit the office.
                  </p>
                  <p className="mt-2 text-[0.9375rem] leading-[1.5] text-[#5B4B6B]">
                    {siteConfig.emergencyNotice}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#EFE7F6]">
                <h3 className="text-[1.125rem] font-bold text-[#491974]">Service area</h3>
                <p className="mt-1 text-[1.0625rem] leading-[1.55] text-[#2A1140]">
                  {siteConfig.serviceArea}
                </p>
              </div>
            </section>
          </div>

          {/* Right column: Enquiry form */}
          <section
            aria-labelledby="contact-form-heading"
            className="lg:col-span-7 bg-white rounded-[20px] border border-[#E3D8EE] p-7 sm:p-9"
          >
            <h2
              id="contact-form-heading"
              className="text-[1.5rem] sm:text-[1.75rem] font-bold text-[#491974]"
            >
              Send an enquiry
            </h2>
            <p className="mt-2 text-[1.0625rem] text-[#5B4B6B]">
              Fields marked with (required) must be filled in.
            </p>

            {!siteConfig.contactFormConnected && submitStatus === 'idle' && (
              <p className="mt-4 rounded-[12px] bg-[#E6F5F6] px-4 py-3 text-[1.0625rem] text-[#2A1140]">
                Our online form isn&apos;t connected yet. For now, please call{' '}
                <a href={siteConfig.phoneHref} className="font-semibold text-[#0B6B74] underline underline-offset-4">
                  {siteConfig.phoneDisplay}
                </a>
                .
              </p>
            )}

            {/* Screen-reader & visible error summary */}
            {errorList.length > 0 && (
              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                role="alert"
                aria-labelledby="form-error-summary-heading"
                className="mt-6 rounded-[16px] border-2 border-[#9E1C35] bg-[#FDF2F4] p-5"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#9E1C35]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <div>
                    <h3
                      id="form-error-summary-heading"
                      className="text-[1.0625rem] font-bold text-[#7A1026]"
                    >
                      Please check the following before continuing:
                    </h3>
                    <ul className="mt-2 list-disc pl-5 space-y-1 text-[1rem] text-[#7A1026]">
                      {errorList.map(([field, msg]) => (
                        <li key={field}>
                          <a
                            href={`#field-${field}`}
                            className="underline underline-offset-4 font-medium"
                          >
                            {msg}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Status notice after validation when backend is not connected */}
            {submitStatus === 'not-connected' && (
              <div
                ref={statusNoticeRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="mt-6 rounded-[16px] border-2 border-[#5E268B] bg-[#F4EDFA] p-6"
              >
                <p className="text-[1.125rem] font-semibold text-[#2A1140]">
                  Our online form isn&apos;t connected yet. Please call {siteConfig.phoneDisplay} and we&apos;ll be happy to help.
                </p>
                <div className="mt-4">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1.0625rem] transition-colors"
                  >
                    <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="field-name"
                  className="block text-[1.0625rem] font-semibold text-[#2A1140]"
                >
                  Name <span className="font-normal text-[#5B4B6B]">(required)</span>
                </label>
                <input
                  id="field-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={`mt-2 block w-full min-h-[48px] rounded-[12px] border bg-white px-4 py-3 text-[1.125rem] text-[#2A1140] ${
                    errors.name ? 'border-[#9E1C35] border-2' : 'border-[#857399]'
                  }`}
                />
                {errors.name && (
                  <p
                    id="error-name"
                    role="alert"
                    className="mt-2 flex items-start gap-2 text-[1rem] font-medium text-[#8C162D]"
                  >
                    <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone or email */}
              <div>
                <label
                  htmlFor="field-contactMethod"
                  className="block text-[1.0625rem] font-semibold text-[#2A1140]"
                >
                  Phone or email <span className="font-normal text-[#5B4B6B]">(required)</span>
                </label>
                <input
                  id="field-contactMethod"
                  name="contactMethod"
                  type="text"
                  value={contactMethod}
                  onChange={(e) => {
                    setContactMethod(e.target.value);
                    if (errors.contactMethod) {
                      setErrors((prev) => ({ ...prev, contactMethod: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.contactMethod)}
                  aria-describedby={errors.contactMethod ? 'error-contactMethod' : undefined}
                  className={`mt-2 block w-full min-h-[48px] rounded-[12px] border bg-white px-4 py-3 text-[1.125rem] text-[#2A1140] ${
                    errors.contactMethod ? 'border-[#9E1C35] border-2' : 'border-[#857399]'
                  }`}
                />
                {errors.contactMethod && (
                  <p
                    id="error-contactMethod"
                    role="alert"
                    className="mt-2 flex items-start gap-2 text-[1rem] font-medium text-[#8C162D]"
                  >
                    <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>{errors.contactMethod}</span>
                  </p>
                )}
              </div>

              {/* I am a... */}
              <div>
                <label
                  htmlFor="field-callerRole"
                  className="block text-[1.0625rem] font-semibold text-[#2A1140]"
                >
                  I am a...
                </label>
                <select
                  id="field-callerRole"
                  name="callerRole"
                  value={callerRole}
                  onChange={(e) => setCallerRole(e.target.value)}
                  className="mt-2 block w-full min-h-[48px] rounded-[12px] border border-[#857399] bg-white px-4 py-3 text-[1.125rem] text-[#2A1140]"
                >
                  <option value="">Please choose</option>
                  {callerRoleOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* What would you like help with? */}
              <div>
                <label
                  htmlFor="field-helpTopic"
                  className="block text-[1.0625rem] font-semibold text-[#2A1140]"
                >
                  What would you like help with?
                </label>
                <select
                  id="field-helpTopic"
                  name="helpTopic"
                  value={helpTopic}
                  onChange={(e) => setHelpTopic(e.target.value)}
                  className="mt-2 block w-full min-h-[48px] rounded-[12px] border border-[#857399] bg-white px-4 py-3 text-[1.125rem] text-[#2A1140]"
                >
                  <option value="">Please choose</option>
                  {helpOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message (optional) + privacy note beside/above */}
              <div>
                <label
                  htmlFor="field-message"
                  className="block text-[1.0625rem] font-semibold text-[#2A1140]"
                >
                  Message <span className="font-normal text-[#5B4B6B]">(optional)</span>
                </label>
                <p id="message-privacy-note" className="mt-1.5 text-[1rem] leading-[1.5] text-[#5B4B6B]">
                  Please don&apos;t include medical details or your NDIS number here. We can talk about those privately.
                </p>
                <textarea
                  id="field-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-describedby="message-privacy-note"
                  className="mt-2 block w-full rounded-[12px] border border-[#857399] bg-white px-4 py-3 text-[1.125rem] text-[#2A1140]"
                />
              </div>

              {/* Consent checkbox */}
              <div>
                <div className="flex items-start gap-3.5">
                  <input
                    id="field-privacyConsent"
                    name="privacyConsent"
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => {
                      setPrivacyConsent(e.target.checked);
                      if (errors.privacyConsent) {
                        setErrors((prev) => ({ ...prev, privacyConsent: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.privacyConsent)}
                    aria-describedby={errors.privacyConsent ? 'error-privacyConsent' : undefined}
                    className="mt-1 h-6 w-6 shrink-0 rounded border border-[#857399] accent-[#5E268B]"
                  />
                  <label
                    htmlFor="field-privacyConsent"
                    className="text-[1.0625rem] leading-[1.55] text-[#2A1140]"
                  >
                    I agree that {siteConfig.brandName} may use these details to respond to my enquiry, as set out on the{' '}
                    <AppLink
                      to="/privacy"
                      target="_blank"
                      className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
                    >
                      Privacy page
                      <span className="sr-only"> (opens in a new tab)</span>
                    </AppLink>
                    . <span className="text-[#5B4B6B]">(required)</span>
                  </label>
                </div>
                {errors.privacyConsent && (
                  <p
                    id="error-privacyConsent"
                    role="alert"
                    className="mt-2 flex items-start gap-2 text-[1rem] font-medium text-[#8C162D]"
                  >
                    <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>{errors.privacyConsent}</span>
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-full bg-[#5E268B] hover:bg-[#491974] disabled:opacity-60 text-white font-semibold text-[1.0625rem] transition-colors whitespace-nowrap"
                >
                  {isSubmitting ? 'Checking...' : 'Send enquiry'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
