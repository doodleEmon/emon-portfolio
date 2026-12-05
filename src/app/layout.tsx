import type { Metadata } from 'next';
import Background from '@/components/layout/Background';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import ResumeProvider from '@/components/resume/ResumeProvider';
import { PROFILE } from '@/data/profile';
// import '@fontsource-variable/inter';
// import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import ScrollToTopButton from '@/components/layout/ScrollToTopButton';

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: PROFILE.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div
          id="top"
          className="min-h-screen bg-[#06090f] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden relative"
        >
          <ResumeProvider>
            <Background />
            <Navbar />
            {children}
            <ScrollToTopButton />
            <Footer />
          </ResumeProvider>
        </div>
      </body>
    </html>
  );
}
