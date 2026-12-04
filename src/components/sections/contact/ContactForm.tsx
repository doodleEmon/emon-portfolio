'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY_FORM);

  // No backend yet: hand the message to the visitor's email app.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = `${formData.message}\n\n${formData.name} (${formData.email})`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      formData.subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-7 rounded-2xl bg-[#080d17]/90 border border-white/10 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-mono-code text-slate-400">YOUR NAME</label>
          <input
            type="text"
            required
            id="contact-name"
          value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Sarah Jenkins"
            className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition-colors"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-mono-code text-slate-400">YOUR EMAIL</label>
          <input
            type="email"
            required
            id="contact-email"
          value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="sarah@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="text-xs font-mono-code text-slate-400">SUBJECT</label>
        <input
          type="text"
          required
          id="contact-subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Next.js Full-Stack Role / Project Inquiry"
          className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-mono-code text-slate-400">MESSAGE</label>
        <textarea
          rows={4}
          required
          id="contact-message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about your project, team, or timeline..."
          className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-600 transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>Send Message</span>
      </button>

      <p className="text-xs text-center text-slate-500 font-mono-code pt-1">
        Opens your email app. You can also write to {PROFILE.email}.
      </p>
    </form>
  );
}
