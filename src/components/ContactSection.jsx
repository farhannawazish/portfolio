import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { heroData, profiles } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SocialIcon } from './SocialIcons';

const socialOrder = ['linkedin', 'github', 'leetcode', 'codechef'];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const orderedSocials = socialOrder
    .map((id) => profiles.find((profile) => profile.id === id))
    .filter(Boolean);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(heroData.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = heroData.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 5) {
      nextErrors.message = 'Please enter a short message (at least 5 characters).';
    }
    return nextErrors;
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${heroData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('');

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

    if (endpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }),
        });

        if (res.ok) {
          setStatusMessage('Message Sent — Thank you! I will get back to you soon.');
          setFormData({ name: '', email: '', message: '' });
          return;
        }
      } catch {
        // Fall through to mailto if network request fails
      } finally {
        setIsSubmitting(false);
      }
    }

    openMailtoFallback();
    setStatusMessage('Message Ready — Your email client has been opened with your message.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-10 sm:py-14 pb-16">
      <SectionHeader
        eyebrow="INQUIRY"
        title="Contact Me"
        subtitle="Open for internships, collaborations & engineering roles"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="nb-card rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-amberAccent dark:text-mustard">
                  INQUIRY
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-inkLight">
                  Start a Conversation.
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/80 dark:text-inkLight/80">
                  Have an internship role, project idea, or full-stack collaboration in mind? My
                  inbox is always open.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className={`nb-btn w-full justify-between px-4 py-3.5 rounded-xl font-mono text-xs sm:text-sm ${
                  copied
                    ? 'bg-mint text-ink'
                    : 'bg-paper dark:bg-charcoal text-ink dark:text-inkLight'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="truncate">{heroData.email}</span>
                </span>
                <span className="flex items-center gap-1.5 shrink-0 font-bold">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </span>
              </button>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-inkLight/70 mb-3">
                  Connect Online
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {orderedSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      title={social.platform}
                      className="nb-btn w-11 h-11 rounded-full bg-paper dark:bg-charcoal text-ink dark:text-inkLight hover:bg-mustard hover:text-ink dark:hover:bg-mustard dark:hover:text-ink"
                    >
                      <SocialIcon id={social.id} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="nb-border rounded-2xl p-5 sm:p-7 bg-paper dark:bg-charcoal shadow-brutal dark:shadow-brutal-dark space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-inkLight mb-2"
                  >
                    FULL NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark text-ink dark:text-inkLight placeholder:text-ink/45 dark:placeholder:text-inkLight/45 focus:outline-none focus:ring-2 focus:ring-amberAccent dark:focus:ring-mustard text-sm sm:text-base"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-xs font-semibold text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-inkLight mb-2"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark text-ink dark:text-inkLight placeholder:text-ink/45 dark:placeholder:text-inkLight/45 focus:outline-none focus:ring-2 focus:ring-amberAccent dark:focus:ring-mustard text-sm sm:text-base"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-xs font-semibold text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-inkLight mb-2"
                  >
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange('message')}
                    placeholder="Hello, I would like to discuss..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark text-ink dark:text-inkLight placeholder:text-ink/45 dark:placeholder:text-inkLight/45 focus:outline-none focus:ring-2 focus:ring-amberAccent dark:focus:ring-mustard text-sm sm:text-base resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-xs font-semibold text-red-600 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className="nb-border rounded-xl px-4 py-3 bg-mint/25 dark:bg-mint/20 font-mono text-xs sm:text-sm font-semibold text-ink dark:text-inkLight flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="nb-btn w-full py-3.5 px-6 rounded-xl bg-mustard text-ink text-sm sm:text-base disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
