import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Instagram,
  Mail,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/site';
import {
  PRIMARY_EMAIL,
  PRIMARY_MAILTO,
  VERIFIED_SOCIAL_LINKS,
  type SocialPlatformId,
} from '../../data/socialLinks';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ICON_MAP: Record<SocialPlatformId, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  github: Github,
  email: Mail,
};

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'info' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (!SITE_CONFIG.contact.formEndpoint) {
      setStatus('info');
      setFeedback(
        `Form validation passed! To send directly without a backend, click "Send Direct Email" below to email ${PRIMARY_EMAIL}, or configure contact.formEndpoint in src/data/site.ts.`
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const res = await fetch(SITE_CONFIG.contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setFeedback('Message sent successfully. Thank you for reaching out!');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setFeedback('Unable to send message right now. Please try emailing directly.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your message. Please try again later.');
    }
  };

  return (
    <section id="contact" className="relative z-10 px-5 py-24 pb-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Connect"
          title="LET'S CONNECT"
          subtitle="Have an idea, project or opportunity? Let's connect and create something meaningful."
        />

        {/* Three interactive 3D verified social cards */}
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {VERIFIED_SOCIAL_LINKS.map((social, idx) => {
            const Icon = ICON_MAP[social.id];
            return (
              <motion.div
                key={social.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <TiltCard
                  maxTilt={6}
                  className="group glass-panel flex h-full flex-col justify-between rounded-2xl p-6 transition hover:border-sky-400/45"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-200 transition-all duration-300 group-hover:border-sky-400/50 group-hover:bg-sky-500/15 group-hover:text-sky-300 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400" />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {social.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] break-all text-sky-400/90">
                      {social.handle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {social.description}
                    </p>
                  </div>

                  <a
                    href={social.url}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:border-sky-400/55 hover:bg-sky-500/18"
                  >
                    <span>{social.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Form + Direct Email CTA */}
        <div className="grid gap-6 lg:grid-cols-12">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-8"
          >
            <h3 className="mb-5 font-display text-lg font-semibold text-white">
              Send a Message
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Name
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/12 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400/60"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Email
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/12 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400/60"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Subject
              </span>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What would you like to discuss?"
                className="w-full rounded-xl border border-white/12 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400/60"
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Message
              </span>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full rounded-xl border border-white/12 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400/60"
              />
            </label>

            {feedback && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                  status === 'success'
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                    : status === 'error'
                      ? 'border-red-400/35 bg-red-500/10 text-red-200'
                      : 'border-sky-400/35 bg-sky-500/10 text-sky-200'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#050608] transition hover:bg-sky-100 hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </motion.form>

          {/* Direct Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/12 text-sky-300">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                Direct Email
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Prefer emailing directly? Reach me anytime at:
              </p>
              <p className="mt-2 break-all font-mono text-xs text-sky-300">
                {PRIMARY_EMAIL}
              </p>

              <MagneticButton
                href={PRIMARY_MAILTO}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500/20 px-5 py-3 text-sm font-semibold text-white border border-sky-400/45 transition hover:bg-sky-500/30 hover:border-sky-300"
              >
                <Mail className="h-4 w-4" />
                <span>Send Direct Email</span>
              </MagneticButton>

              <a
                href={SITE_CONFIG.studyPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/45 hover:text-white"
              >
                <span>Open Study Portal (StudyZonee)</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" />
              </a>

              <div className="mt-4 rounded-xl border border-dashed border-white/12 bg-white/[0.02] px-3.5 py-2.5 font-mono text-[11px] text-slate-400">
                LinkedIn: URL pending (no placeholder link invented)
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">
              &ldquo;{SITE_CONFIG.closingStatement}&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
