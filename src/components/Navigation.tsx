import React, { useEffect, useState } from 'react';
import { MenuIcon, XIcon, SunIcon, MoonIcon, FileTextIcon } from 'lucide-react';
import { useLanguage, Lang } from '../lib/i18n';
import { useTheme } from '../lib/theme';
const navKeys = [
{
  key: 'nav.home',
  href: '#home'
},
{
  key: 'nav.about',
  href: '#about'
},
{
  key: 'nav.services',
  href: '#services'
},
{
  key: 'nav.stack',
  href: '#stack'
},
{
  key: 'nav.projects',
  href: '#projects'
},
{
  key: 'nav.experience',
  href: '#experience'
},
{
  key: 'nav.education',
  href: '#education'
},
{
  key: 'nav.gallery',
  href: '#gallery'
},
{
  key: 'nav.certificates',
  href: '#certificates'
},
{
  key: 'nav.testimonials',
  href: '#testimonials'
},
{
  key: 'nav.contact',
  href: '#contact'
}];

const langs: Lang[] = ['en', 'uz', 'ru'];
interface NavigationProps {
  onOpenCV?: () => void;
}
export function Navigation({ onOpenCV }: NavigationProps) {
  const { t, lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navKeys.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleClick = (href: string) => {
    setMobileOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-lg shadow-black/10' : 'bg-transparent'}`}
      role="navigation"
      aria-label="Main navigation">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClick('#home');
            }}
            className="flex items-center gap-0.5 font-mono text-xl font-bold t-green text-glow-green">
            
            AR
            <span
              className="cursor-blink"
              style={{
                color: 'var(--color-green)'
              }}>
              
              _
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-0.5">
            {navKeys.map((link) =>
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleClick(link.href);
              }}
              className="relative px-2 py-1.5 text-[11px] font-mono transition-colors duration-200 rounded-md"
              style={
              activeSection === link.href.slice(1) ?
              {
                color: 'var(--color-green)'
              } :
              {
                color: 'var(--color-text-muted)'
              }
              }>
              
                {activeSection === link.href.slice(1) &&
              <span
                className="absolute inset-0 rounded-md"
                style={{
                  background: 'var(--color-green)',
                  opacity: 0.1
                }} />

              }
                <span className="relative">{t(link.key)}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* CV Button */}
            <button
              onClick={onOpenCV}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-all duration-200 hover:scale-105"
              style={{
                background: 'var(--color-green)',
                color: theme === 'dark' ? '#0a0a0f' : '#fff'
              }}>
              
              <FileTextIcon className="w-3.5 h-3.5" />
              CV
            </button>

            <div className="hidden sm:flex items-center gap-0.5 glass rounded-lg p-0.5">
              {langs.map((l) =>
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-2 py-1 text-[11px] font-mono font-semibold rounded-md transition-all duration-200 uppercase"
                style={
                lang === l ?
                {
                  background: 'var(--color-green)',
                  color: theme === 'dark' ? '#0a0a0f' : '#fff'
                } :
                {
                  color: 'var(--color-text-muted)'
                }
                }>
                
                  {l}
                </button>
              )}
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg glass transition-colors hover:scale-105"
              aria-label="Toggle theme">
              
              {theme === 'dark' ?
              <SunIcon
                className="w-4 h-4"
                style={{
                  color: 'var(--color-orange)'
                }} /> :


              <MoonIcon
                className="w-4 h-4"
                style={{
                  color: 'var(--color-cyan)'
                }} />

              }
            </button>

            <button
              className="xl:hidden p-2 t-muted transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}>
              
              {mobileOpen ?
              <XIcon className="w-5 h-5" /> :

              <MenuIcon className="w-5 h-5" />
              }
            </button>
          </div>
        </div>
      </div>

      {mobileOpen &&
      <div
        className="xl:hidden glass-strong border-t"
        style={{
          borderColor: 'var(--color-border)'
        }}>
        
          <div className="px-4 py-3 space-y-1 max-h-[70vh] overflow-y-auto">
            {navKeys.map((link) =>
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              handleClick(link.href);
            }}
            className="block px-3 py-2.5 rounded-md text-sm font-mono transition-colors"
            style={
            activeSection === link.href.slice(1) ?
            {
              color: 'var(--color-green)',
              background: 'rgba(0,255,136,0.08)'
            } :
            {
              color: 'var(--color-text-muted)'
            }
            }>
            
                {t(link.key)}
              </a>
          )}
            {/* Mobile CV button */}
            <button
            onClick={() => {
              setMobileOpen(false);
              onOpenCV?.();
            }}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-mono font-semibold transition-colors"
            style={{
              color: 'var(--color-green)'
            }}>
            
              <FileTextIcon className="w-4 h-4" />
              {t('nav.cv')}
            </button>
            <div
            className="flex items-center gap-2 pt-3 mt-3 border-t"
            style={{
              borderColor: 'var(--color-border)'
            }}>
            
              {langs.map((l) =>
            <button
              key={l}
              onClick={() => setLang(l)}
              className="px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-all uppercase"
              style={
              lang === l ?
              {
                background: 'var(--color-green)',
                color: theme === 'dark' ? '#0a0a0f' : '#fff'
              } :
              {
                color: 'var(--color-text-muted)'
              }
              }>
              
                  {l}
                </button>
            )}
            </div>
          </div>
        </div>
      }
    </nav>);

}