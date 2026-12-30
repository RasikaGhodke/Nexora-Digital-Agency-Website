import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  BRAND,
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  getWhatsAppUrl,
} from '../data/agencyData';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface ContactSectionProps {
  presetService?: string;
  presetBudget?: string;
  presetVersion: number;
}

interface FormState {
  fullName: string;
  businessName: string;
  mobileNumber: string;
  email: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
  website: string; // Honeypot field — must stay empty
}

const INITIAL_STATE: FormState = {
  fullName: '',
  businessName: '',
  mobileNumber: '',
  email: '',
  serviceRequired: SERVICE_OPTIONS[0],
  projectBudget: BUDGET_OPTIONS[0],
  projectDescription: '',
  website: '',
};

export function ContactSection({
  presetService,
  presetBudget,
  presetVersion,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'error';
    message: string;
    referenceId?: string;
    whatsappUrl?: string;
  } | null>(null);

  const formLoadedAtRef = useRef<number>(Date.now());
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (presetVersion === 0) return;
    setForm((prev) => ({
      ...prev,
      serviceRequired:
        presetService && SERVICE_OPTIONS.includes(presetService)
          ? presetService
          : prev.serviceRequired,
      projectBudget:
        presetBudget && BUDGET_OPTIONS.includes(presetBudget)
          ? presetBudget
          : prev.projectBudget,
    }));
    setSubmitResult(null);
    const timer = window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: true });
    }, 550);
    return () => window.clearTimeout(timer);
  }, [presetService, presetBudget, presetVersion]);

  const validateClientSide = (data: FormState): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = data.mobileNumber.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.mobileNumber = 'Please enter a valid mobile number (10 to 15 digits).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!data.serviceRequired) {
      errors.serviceRequired = 'Please select a service.';
    }
    if (data.projectDescription.trim().length < 10) {
      errors.projectDescription =
        'Please share a brief description of your project (at least 10 characters).';
    }
    return errors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const buildEnquiryWhatsAppMessage = (data: FormState, referenceId?: string) => {
    const lines = [
      'Hello NEXORA Digital Agency! I would like to submit a project enquiry.',
      '',
      ...(referenceId ? [`Reference ID: ${referenceId}`] : []),
      `Full Name: ${data.fullName.trim()}`,
      ...(data.businessName.trim()
        ? [`Business Name: ${data.businessName.trim()}`]
        : []),
      `Mobile Number: ${data.mobileNumber.trim()}`,
      `Email Address: ${data.email.trim()}`,
      `Service Required: ${data.serviceRequired}`,
      `Project Budget: ${data.projectBudget}`,
      `Project Description: ${data.projectDescription.trim()}`,
    ];
    return lines.join('\n');
  };

  const triggerWhatsAppRedirect = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitResult(null);

    const clientErrors = validateClientSide(form);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitResult({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const submittedData = { ...form };
    const whatsappUrl = getWhatsAppUrl(buildEnquiryWhatsAppMessage(submittedData));

    // Fire WhatsApp redirect synchronously inside the submit gesture so browsers don't block it
    if (!submittedData.website.trim()) {
      triggerWhatsAppRedirect(whatsappUrl);
    }

    setSubmitting(true);
    setFieldErrors({});

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 5000);

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        signal: controller.signal,
        body: JSON.stringify({
          fullName: submittedData.fullName.trim(),
          businessName: submittedData.businessName.trim(),
          mobileNumber: submittedData.mobileNumber.trim(),
          email: submittedData.email.trim(),
          serviceRequired: submittedData.serviceRequired,
          projectBudget: submittedData.projectBudget,
          projectDescription: submittedData.projectDescription.trim(),
          website: submittedData.website,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      window.clearTimeout(timeoutId);
      const payload = await response.json().catch(() => null);

      if (response.ok && payload?.success) {
        const finalUrl = getWhatsAppUrl(
          buildEnquiryWhatsAppMessage(submittedData, payload.referenceId)
        );
        setSubmitResult({
          type: 'success',
          referenceId: payload.referenceId,
          whatsappUrl: finalUrl,
          message: `Your enquiry has been saved and redirected to WhatsApp (${BRAND.whatsappNumberDisplay}). Tap below if WhatsApp didn't open automatically.`,
        });
        setForm(INITIAL_STATE);
        formLoadedAtRef.current = Date.now();
        return;
      }

      if (response.status === 400 && payload?.errors && typeof payload.errors === 'object') {
        setFieldErrors(payload.errors);
        setSubmitResult({
          type: 'error',
          whatsappUrl,
          message:
            payload.message || 'Please correct the highlighted fields and try again.',
        });
        return;
      }
    } catch {
      // Backend unavailable or timed out — WhatsApp link remains ready
    } finally {
      setSubmitting(false);
    }

    setSubmitResult({
      type: 'success',
      whatsappUrl,
      message: `Your enquiry is ready to send on WhatsApp (${BRAND.whatsappNumberDisplay}). Tap below if WhatsApp didn't open automatically.`,
    });
    setForm(INITIAL_STATE);
    formLoadedAtRef.current = Date.now();
  };

  const whatsappSummaryUrl = getWhatsAppUrl(
    `Hello NEXORA Digital Agency! I'm interested in ${form.serviceRequired}${
      form.businessName.trim() ? ` for ${form.businessName.trim()}` : ''
    }. Kindly share more details.`
  );

  return (
    <section
      id="contact"
      className="relative bg-[#080808] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details & WhatsApp CTA */}
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              Contact &amp; Enquiry
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
              Let&apos;s Create Something{' '}
              <span className="italic text-[#D6AD55]">Amazing</span> Together.
            </h2>
            <p className="mt-5 text-sm leading-[1.8] text-white/74 sm:text-[15px]">
              Have a business idea? Looking to build a professional website or landing page?
              Let&apos;s discuss your project.
            </p>

            {/* Agency Contact Facts */}
            <div className="mt-9 space-y-5 border-t border-white/12 pt-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D6AD55]/35 bg-[#D6AD55]/10 text-[#D6AD55]">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#D6AD55] uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-white/90">{BRAND.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D6AD55]/35 bg-[#D6AD55]/10 text-[#D6AD55]">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#D6AD55] uppercase">
                    WhatsApp &amp; Direct Enquiry
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-white/90 transition-colors hover:text-[#D6AD55]"
                  >
                    {BRAND.whatsappNumberDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Box */}
            <div className="mt-9 rounded-sm border border-[#D6AD55]/35 bg-[#121212] p-6">
              <p className="font-serif text-xl font-semibold text-white">
                Prefer a Quick Chat?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/68">
                Send your enquiry directly on WhatsApp and discuss your website idea with Rasika.
              </p>
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[#D6AD55] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D6AD55] transition-colors duration-200 hover:bg-[#D6AD55] hover:text-[#080808]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

            {/* Subtle Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/75 transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55]"
                aria-label="Follow NEXORA on Instagram"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/75 transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55]"
                aria-label="Connect with NEXORA on Facebook"
              >
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/75 transition-colors hover:border-[#D6AD55] hover:text-[#D6AD55]"
                aria-label="Chat with NEXORA on WhatsApp"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Backend-Connected Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-white/12 bg-[#111111] p-6 sm:p-9"
            >
              {/* Hidden Honeypot Anti-Spam Input */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="nexora-website-trap">Leave this field blank</label>
                <input
                  id="nexora-website-trap"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-fullName"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Full Name <span className="text-[#D6AD55]">*</span>
                  </label>
                  <input
                    ref={fullNameInputRef}
                    id="enquiry-fullName"
                    name="fullName"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className={`min-h-[46px] w-full rounded-sm border bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#D6AD55] focus:outline-none ${
                      fieldErrors.fullName ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* Business Name */}
                <div>
                  <label
                    htmlFor="enquiry-businessName"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Business Name
                  </label>
                  <input
                    id="enquiry-businessName"
                    name="businessName"
                    type="text"
                    maxLength={140}
                    autoComplete="organization"
                    value={form.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    placeholder="Your brand or company"
                    className="min-h-[46px] w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#D6AD55] focus:outline-none"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Mobile Number <span className="text-[#D6AD55]">*</span>
                  </label>
                  <input
                    id="enquiry-mobile"
                    name="mobileNumber"
                    type="tel"
                    required
                    maxLength={25}
                    autoComplete="tel"
                    value={form.mobileNumber}
                    onChange={(e) => handleChange('mobileNumber', e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className={`min-h-[46px] w-full rounded-sm border bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#D6AD55] focus:outline-none ${
                      fieldErrors.mobileNumber ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.mobileNumber && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.mobileNumber}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Email Address <span className="text-[#D6AD55]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`min-h-[46px] w-full rounded-sm border bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#D6AD55] focus:outline-none ${
                      fieldErrors.email ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Service Required <span className="text-[#D6AD55]">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="serviceRequired"
                    required
                    value={form.serviceRequired}
                    onChange={(e) => handleChange('serviceRequired', e.target.value)}
                    className={`min-h-[46px] w-full rounded-sm border bg-[#0A0A0A] px-4 py-2.5 text-sm text-white transition-colors focus:border-[#D6AD55] focus:outline-none ${
                      fieldErrors.serviceRequired ? 'border-red-400' : 'border-white/15'
                    }`}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#0A0A0A] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.serviceRequired && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.serviceRequired}
                    </p>
                  )}
                </div>

                {/* Project Budget */}
                <div>
                  <label
                    htmlFor="enquiry-budget"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Project Budget
                  </label>
                  <select
                    id="enquiry-budget"
                    name="projectBudget"
                    value={form.projectBudget}
                    onChange={(e) => handleChange('projectBudget', e.target.value)}
                    className="min-h-[46px] w-full rounded-sm border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm text-white transition-colors focus:border-[#D6AD55] focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#0A0A0A] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Description */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-description"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-white/85"
                  >
                    Project Description <span className="text-[#D6AD55]">*</span>
                  </label>
                  <textarea
                    id="enquiry-description"
                    name="projectDescription"
                    required
                    rows={5}
                    maxLength={2000}
                    value={form.projectDescription}
                    onChange={(e) => handleChange('projectDescription', e.target.value)}
                    placeholder="Tell us about your business, the type of website or creative design you need, and any reference ideas..."
                    className={`w-full resize-y rounded-sm border bg-[#0A0A0A] px-4 py-3 text-sm leading-relaxed text-white placeholder-white/35 transition-colors focus:border-[#D6AD55] focus:outline-none ${
                      fieldErrors.projectDescription ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {fieldErrors.projectDescription && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {fieldErrors.projectDescription}
                    </p>
                  )}
                </div>
              </div>

              {/* Honest Submission Feedback */}
              {submitResult && (
                <div
                  role={submitResult.type === 'error' ? 'alert' : 'status'}
                  className={`mt-6 flex items-start gap-3 rounded-sm border p-4 text-sm ${
                    submitResult.type === 'success'
                      ? 'border-[#D6AD55]/50 bg-[#D6AD55]/10 text-[#F7F3EA]'
                      : 'border-red-400/50 bg-red-500/10 text-red-200'
                  }`}
                >
                  {submitResult.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D6AD55]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{submitResult.message}</p>
                    {submitResult.referenceId && (
                      <p className="mt-1 text-xs text-[#D6AD55]">
                        Reference ID:{' '}
                        <span className="font-semibold tabular-nums">
                          {submitResult.referenceId}
                        </span>
                      </p>
                    )}
                    {submitResult.whatsappUrl && (
                      <a
                        href={submitResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#D6AD55] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors duration-200 hover:bg-[#E4C57A]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Send on WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#D6AD55] px-8 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] transition-colors duration-200 hover:bg-[#E4C57A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-white/48">
                  All required fields are marked with <span className="text-[#D6AD55]">*</span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
