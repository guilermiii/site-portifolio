import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  MessageSquare,
  Award,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export default function ContactSection() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].contact;
  const data = getPortfolioData(lang);
  const { copied, error: copyError, copy } = useCopyToClipboard();

  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'mailto'>('idle');
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t.errEmail;
    if (form.message.trim().length < 10) next.message = t.errMessage;
    return next;
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`[Portfólio] Contato de ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Nome: ${form.name.trim()}\nE-mail: ${form.email.trim()}\n\nMensagem:\n${form.message.trim()}`
    );
    window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitNotice(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (CONTACT_ENDPOINT) {
      setStatus('submitting');
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        return;
      } catch {
        setSubmitNotice(t.errSend);
      }
    }

    openMailtoFallback();
    setStatus('mailto');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-16 border-t border-slate-200 dark:border-slate-800/80 bg-gradient-to-b from-transparent to-slate-100/60 dark:to-slate-950/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-xl backdrop-blur-md">
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Actions & Social Cards */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-500/30">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t.badge}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                  {t.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {t.description}
                </p>
              </div>

              {/* Quick 1-click Copy Email */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => copy(data.profile.email)}
                  aria-label={t.copyEmail}
                  className="min-h-[46px] inline-flex items-center space-x-2.5 px-4 py-3 rounded-xl font-mono text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 transition shadow-sm"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                  <span>{copied ? t.emailCopied : data.profile.email}</span>
                </button>

                <div aria-live="polite" className="min-h-[18px] text-xs font-mono">
                  {copied && <span className="text-emerald-700 dark:text-emerald-400">{t.emailCopiedLive}</span>}
                  {copyError && <span className="text-rose-600 dark:text-rose-400">{copyError}</span>}
                </div>
              </div>

              {/* Social Links Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                <a
                  href={`mailto:${data.profile.email}`}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 hover:bg-white dark:hover:bg-slate-900 transition flex flex-col justify-between group shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[10px] text-slate-500">{t.directContact}</span>
                  </div>
                  <div className="mt-3">
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                      E-mail
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {data.profile.email}
                    </div>
                  </div>
                </a>

                <a
                  href={data.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 hover:bg-white dark:hover:bg-slate-900 transition flex flex-col justify-between group shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Linkedin className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                    <span className="text-[10px] text-slate-500">{t.officialProfile}</span>
                  </div>
                  <div className="mt-3">
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                      LinkedIn
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">guilherme--desouza</div>
                  </div>
                </a>

                <a
                  href={data.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 hover:bg-white dark:hover:bg-slate-900 transition flex flex-col justify-between group shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Github className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[10px] text-slate-500">{t.repositories}</span>
                  </div>
                  <div className="mt-3">
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                      GitHub
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">github.com/guilermiii</div>
                  </div>
                </a>

                <a
                  href={data.profile.credly}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 hover:bg-white dark:hover:bg-slate-900 transition flex flex-col justify-between group shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <span className="text-[10px] text-slate-500">{t.badgesCount}</span>
                  </div>
                  <div className="mt-3">
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                      Credly
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">guilherme-souza</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-5 sm:p-6 shadow-sm">
              <div className="mb-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t.formTitle}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{t.formSubtitle}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={t.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full min-h-[46px] inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl font-semibold text-sm bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 active:scale-[0.99] text-slate-950 transition shadow-lg shadow-emerald-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? t.submittingBtn : t.submitBtn}</span>
                </button>

                <div aria-live="polite">
                  {submitNotice && (
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-mono">{submitNotice}</p>
                  )}
                  {(status === 'success' || status === 'mailto') && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold">{t.successMsg}</div>
                        {status === 'mailto' && <p className="mt-0.5 opacity-90">{t.mailtoHint}</p>}
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
