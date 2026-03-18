import React, { useState } from 'react';
import { ThemeProvider } from './lib/theme';
import { LanguageProvider } from './lib/i18n';
import { Navigation } from './components/Navigation';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Gallery } from './components/Gallery';
import { Certificates } from './components/Certificates';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { CVGenerator } from './components/CVGenerator';
export function App() {
  const [cvOpen, setCvOpen] = useState(false);
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div
          className="min-h-screen w-full overflow-x-hidden transition-colors duration-300"
          style={{
            background: 'var(--color-base)',
            color: 'var(--color-text)'
          }}>
          
          <AnimatedBackground />
          <Navigation onOpenCV={() => setCvOpen(true)} />
          <main>
            <Hero onOpenCV={() => setCvOpen(true)} />
            <About />
            <Services />
            <TechStack />
            <Projects />
            <Experience />
            <Education />
            <Gallery />
            <Certificates />
            <Testimonials />
            <Contact />
          </main>
          <CVGenerator open={cvOpen} onClose={() => setCvOpen(false)} />
        </div>
      </LanguageProvider>
    </ThemeProvider>);

}