import { Send } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-28">
      <Reveal>
        <div className="rounded-3xl bg-linear-to-br from-[#0c1424] via-[#09101d] to-[#0b1322] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Corner Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-[90px] pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Direct Info & One-Click Copy Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono-code text-emerald-300">
                  <Send className="w-3.5 h-3.5" />
                  <span>GET IN TOUCH</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Let’s Build Something{' '}
                  <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Exceptional
                  </span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Looking for a dedicated Full-Stack Software Engineer skilled in Next.js,
                  TypeScript, and scalable backend APIs? Reach out directly or send a message.
                </p>
              </div>

              <ContactInfo />
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
