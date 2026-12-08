import Contact from '@/components/sections/contact/Contact';
import Experience from '@/components/sections/experience/Experience';
import Hero from '@/components/sections/hero/Hero';
import Projects from '@/components/sections/projects/Projects';
import SkillMarquee from '@/components/sections/skills/SkillMarquee';
import Skills from '@/components/sections/skills/Skills';

export default function HomePage() {
  return (
    <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-20 space-y-28 sm:space-y-36">
      <Hero />
      <SkillMarquee />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}
