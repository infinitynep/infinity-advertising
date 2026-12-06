import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const preselectedProject = searchParams.get('project') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    subject: preselectedService || '',
    message: preselectedProject
      ? `I would like to discuss a project similar to: ${preselectedProject}`
      : '',
  });
  const [trackedParams, setTrackedParams] = useState(`${preselectedService}|${preselectedProject}`);
  const currentParams = `${preselectedService}|${preselectedProject}`;
  if (currentParams !== trackedParams) {
    setTrackedParams(currentParams);
    setFormData((prev) => ({
      ...prev,
      subject: preselectedService || prev.subject,
      message: preselectedProject
        ? `I would like to discuss a project similar to: ${preselectedProject}`
        : prev.message,
    }));
  }

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject for your inquiry.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please describe your inquiry or project brief.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      `[Website Inquiry] ${formData.subject} — ${formData.fullName}`
    );
    const mailBody = encodeURIComponent(
      `Hello Infinity Advertising Pvt. Ltd.,\n\n` +
        `Full Name: ${formData.fullName}\n` +
        `Email Address: ${formData.email}\n` +
        `Phone Number: ${formData.phone}\n` +
        `Company / Organization: ${formData.company || 'Not specified'}\n` +
        `Subject: ${formData.subject}\n\n` +
        `Message:\n${formData.message}\n`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const buildPlainInquiryText = () =>
    `Full Name: ${formData.fullName}\n` +
    `Email Address: ${formData.email}\n` +
    `Phone Number: ${formData.phone}\n` +
    `Company / Organization: ${formData.company || 'Not specified'}\n` +
    `Subject: ${formData.subject}\n\n` +
    `Message:\n${formData.message}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setDraftPrepared(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="Contact Us | Start a Conversation — Infinity Advertising"
        description="Get in touch with Infinity Advertising Pvt. Ltd. at Blue Star Complex, 6th Floor (609), Tripureshwor, Kathmandu, Nepal. Phone: +977-1-5347277, Email: infinity.nep@gmail.com."
        canonicalPath="/contact"
      />

      {/* =================================================================== */}
      {/* HERO SECTION                                                        */}
      {/* =================================================================== */}
      <section className="pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center space-x-2 text-xs font-medium text-brand-charcoal/55 mb-10"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-charcoal font-semibold">Contact</span>
          </nav>

          <div className="animate-fade-up max-w-3xl space-y-5">
            <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
              <span className="w-8 h-[1px] bg-brand-blue" />
              <span>CONTACT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-brand-charcoal tracking-[-0.03em] leading-[1.08]">
              Let’s Start a Conversation.
            </h1>

            <p className="text-base sm:text-xl text-brand-charcoal/75 leading-relaxed max-w-2xl">
              Whether you are launching a new brand, planning an advertising campaign, or coordinating an upcoming event, we invite you to share your requirements with our Kathmandu team.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CONTACT DETAILS, MAP & INQUIRY FORM                                 */}
      {/* =================================================================== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Details & Verified Map */}
            <div className="lg:col-span-5 space-y-10">
              <Reveal>
                <div className="space-y-6">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue mb-2">
                      HEADQUARTERS
                    </div>
                    <h2 className="text-2xl font-extrabold text-brand-charcoal">
                      {COMPANY_INFO.name}
                    </h2>
                  </div>

                  <div className="border-t border-brand-light-gray divide-y divide-brand-light-gray">
                    {/* Address */}
                    <div className="py-4 flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                        <div className="text-sm text-brand-charcoal/85 leading-relaxed">
                          Blue Star Complex, 6th Floor (609),
                          <br />
                          Tripureshwor, Kathmandu, Nepal
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(COMPANY_INFO.address, 'address')}
                        className="p-1.5 text-brand-charcoal/45 hover:text-brand-blue transition-colors"
                        aria-label="Copy office address"
                        title="Copy address"
                      >
                        {copiedKey === 'address' ? (
                          <Check className="w-4 h-4 text-brand-blue" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Phone */}
                    <div className="py-4 flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-3">
                        <Phone className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-brand-charcoal/50 font-semibold">
                            Telephone
                          </div>
                          <a
                            href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`}
                            className="text-sm font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
                          >
                            {COMPANY_INFO.phone}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                        className="p-1.5 text-brand-charcoal/45 hover:text-brand-blue transition-colors"
                        aria-label="Copy phone number"
                        title="Copy phone number"
                      >
                        {copiedKey === 'phone' ? (
                          <Check className="w-4 h-4 text-brand-blue" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Email */}
                    <div className="py-4 flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-3">
                        <Mail className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-brand-charcoal/50 font-semibold">
                            Email
                          </div>
                          <a
                            href={`mailto:${COMPANY_INFO.email}`}
                            className="text-sm font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
                          >
                            {COMPANY_INFO.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                        className="p-1.5 text-brand-charcoal/45 hover:text-brand-blue transition-colors"
                        aria-label="Copy email address"
                        title="Copy email address"
                      >
                        {copiedKey === 'email' ? (
                          <Check className="w-4 h-4 text-brand-blue" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Office Hours */}
                    <div className="py-4 flex items-start space-x-3">
                      <Clock className="w-4 h-4 text-brand-blue shrink-0 mt-1" />
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-brand-charcoal/50 font-semibold">
                          Studio Hours
                        </div>
                        <div className="text-sm text-brand-charcoal/80">
                          {COMPANY_INFO.workingHours}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Verified Map Embed */}
              <Reveal delay={80}>
                <div className="border border-brand-light-gray rounded-sm overflow-hidden bg-white">
                  <div className="px-4 py-3 bg-[#F2F4F6] border-b border-brand-light-gray flex items-center justify-between text-xs">
                    <span className="font-semibold text-brand-charcoal">
                      Tripureshwor, Kathmandu Location
                    </span>
                    <a
                      href={COMPANY_INFO.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 font-semibold text-brand-blue hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="aspect-[16/10] w-full bg-[#F2F4F6]">
                    <iframe
                      title="Infinity Advertising Pvt. Ltd. Office Location Map"
                      src={COMPANY_INFO.googleMapsEmbed}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Accessible Inquiry Form with Honest Email Fallback */}
            <div className="lg:col-span-7">
              <Reveal delay={60}>
                <div className="p-6 sm:p-10 bg-[#F2F4F6]/65 border border-brand-light-gray rounded-sm space-y-8">
                  <div className="space-y-2 border-b border-brand-light-gray pb-6">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-charcoal">
                      Project Inquiry Form
                    </h2>
                    <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                      Complete the fields below to prepare your inquiry email to{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-brand-blue font-medium hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      .
                    </p>
                  </div>

                  {/* Honest Email Fallback Notice (shown only after validation passes & mailto triggers) */}
                  {draftPrepared && (
                    <div
                      role="status"
                      className="p-5 bg-white border-l-2 border-brand-blue space-y-3 text-sm"
                    >
                      <div className="font-bold text-brand-charcoal">
                        Email Draft Ready in Your Email Client
                      </div>
                      <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed">
                        This static website does not submit messages directly to an automated backend server. If your email app did not open automatically, please click{' '}
                        <strong>Open Email App</strong> below, copy your inquiry text, or send directly to{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="text-brand-blue font-semibold hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                        .
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-brand-charcoal text-white text-xs font-semibold hover:bg-brand-blue transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(buildPlainInquiryText(), 'inquiry')}
                          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full border border-brand-charcoal/25 bg-white text-brand-charcoal text-xs font-semibold hover:border-brand-blue hover:text-brand-blue transition-colors"
                        >
                          {copiedKey === 'inquiry' ? (
                            <Check className="w-3.5 h-3.5 text-brand-blue" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {copiedKey === 'inquiry' ? 'Inquiry Copied' : 'Copy Inquiry Text'}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-2"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => {
                            setFormData({ ...formData, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: '' });
                          }}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 text-sm bg-white border rounded-sm focus:outline-none focus:border-brand-blue transition-colors ${
                            errors.fullName ? 'border-red-500' : 'border-brand-light-gray'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="error-fullName"
                            className="mt-1.5 text-xs text-red-600 flex items-center space-x-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-2"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: '' });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          placeholder="name@company.com"
                          className={`w-full px-4 py-3 text-sm bg-white border rounded-sm focus:outline-none focus:border-brand-blue transition-colors ${
                            errors.email ? 'border-red-500' : 'border-brand-light-gray'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            className="mt-1.5 text-xs text-red-600 flex items-center space-x-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-2"
                        >
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: '' });
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          placeholder="+977-98..."
                          className={`w-full px-4 py-3 text-sm bg-white border rounded-sm focus:outline-none focus:border-brand-blue transition-colors ${
                            errors.phone ? 'border-red-500' : 'border-brand-light-gray'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="error-phone"
                            className="mt-1.5 text-xs text-red-600 flex items-center space-x-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* Company / Organization */}
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-2"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Organization name"
                          className="w-full px-4 py-3 text-sm bg-white border border-brand-light-gray rounded-sm focus:outline-none focus:border-brand-blue transition-colors"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-2"
                      >
                        Subject <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => {
                          setFormData({ ...formData, subject: e.target.value });
                          if (errors.subject) setErrors({ ...errors, subject: '' });
                        }}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'error-subject' : undefined}
                        placeholder="e.g. Brand Development, Advertising Campaign, Event Management"
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm focus:outline-none focus:border-brand-blue transition-colors ${
                          errors.subject ? 'border-red-500' : 'border-brand-light-gray'
                        }`}
                      />
                      {errors.subject && (
                        <p
                          id="error-subject"
                          className="mt-1.5 text-xs text-red-600 flex items-center space-x-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal mb-2"
                      >
                        Message <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: '' });
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        placeholder="Share your goals, timeline, or campaign requirements..."
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm focus:outline-none focus:border-brand-blue transition-colors resize-none ${
                          errors.message ? 'border-red-500' : 'border-brand-light-gray'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          className="mt-1.5 text-xs text-red-600 flex items-center space-x-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-full bg-brand-charcoal text-white text-sm font-semibold hover:bg-brand-blue transition-colors duration-200"
                      >
                        <span>Send Inquiry</span>
                        <Send className="w-4 h-4" />
                      </button>

                      <span className="text-xs text-brand-charcoal/55">
                        Opens your configured email client addressed to {COMPANY_INFO.email}
                      </span>
                    </div>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* FINAL INVITATION CTA                                                */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F2F4F6] border-t border-brand-light-gray/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  EXPLORE FURTHER
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight leading-[1.12]">
                  Ready When You Are.
                </h2>
                <p className="text-base text-brand-charcoal/70 leading-relaxed">
                  Review our full service capabilities or reach us directly by phone at{' '}
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`}
                    className="text-brand-charcoal font-semibold hover:text-brand-blue"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/services"
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-brand-charcoal text-white text-sm font-semibold hover:bg-brand-blue transition-colors group"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full border border-brand-charcoal/25 text-brand-charcoal text-sm font-semibold hover:border-brand-blue hover:text-brand-blue transition-colors"
                >
                  <span>View Portfolio</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
