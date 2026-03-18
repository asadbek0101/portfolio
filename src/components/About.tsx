import React, { useEffect, useState, useRef, Children } from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseIcon,
  CodeIcon,
  CpuIcon,
  BinaryIcon,
  UserIcon,
  BookOpenIcon } from
'lucide-react';
import { useLanguage } from '../lib/i18n';
function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return count;
}
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};
export function About() {
  const { t } = useLanguage();
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      {
        threshold: 0.3
      }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const years = useCountUp(4, 1500, inView);
  const companies = useCountUp(3, 1200, inView);
  const techs = useCountUp(8, 1400, inView);
  return (
    <section id="about" className="relative z-10 py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            x: -20
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.5
          }}
          className="mb-12">
          
          <h2
            className="font-mono text-2xl sm:text-3xl font-bold"
            style={{
              color: 'var(--color-text)'
            }}>
            
            <span
              style={{
                color: 'var(--color-green)'
              }}>
              
              ~/
            </span>
            {t('about.title')} <span className="t-muted">$</span>
            <span
              className="cursor-blink ml-1"
              style={{
                color: 'var(--color-green)'
              }}>
              
              _
            </span>
          </h2>
        </motion.div>

        {/* Bio with image */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: 0.1
            }}
            className="lg:col-span-2">
            
            <p
              className="text-lg leading-relaxed mb-6"
              style={{
                color: 'var(--color-text-muted)'
              }}>
              
              {t('about.bio')}
            </p>
          </motion.div>
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: 0.2
            }}
            className="flex justify-center lg:justify-end">
            
            {/* PLACEHOLDER: Replace with your photo */}
            <div className="w-48 h-60 rounded-xl overflow-hidden glass glow-cyan">
              <img
                src="https://picsum.photos/seed/asadbek-about/300/400"
                alt="Asadbek at work"
                className="w-full h-full object-cover" />
              
            </div>
          </motion.div>
        </div>

        {/* Who Am I */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.5,
            delay: 0.2
          }}
          className="glass rounded-xl p-6 sm:p-8 mb-8 glow-cyan">
          
          <div className="flex items-center gap-3 mb-4">
            <UserIcon
              className="w-5 h-5"
              style={{
                color: 'var(--color-cyan)'
              }} />
            
            <h3
              className="font-mono text-lg font-bold"
              style={{
                color: 'var(--color-text)'
              }}>
              
              {t('about.whoAmI')}
            </h3>
          </div>
          <p
            className="leading-relaxed"
            style={{
              color: 'var(--color-text-muted)'
            }}>
            
            {t('about.whoAmIText')}
          </p>
        </motion.div>

        {/* My Story */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.5,
            delay: 0.3
          }}
          className="glass rounded-xl p-6 sm:p-8 mb-16 glow-green">
          
          <div className="flex items-center gap-3 mb-4">
            <BookOpenIcon
              className="w-5 h-5"
              style={{
                color: 'var(--color-green)'
              }} />
            
            <h3
              className="font-mono text-lg font-bold"
              style={{
                color: 'var(--color-text)'
              }}>
              
              {t('about.myStory')}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <p
                className="leading-relaxed"
                style={{
                  color: 'var(--color-text-muted)'
                }}>
                
                {t('about.storyText')}
              </p>
            </div>
            {/* PLACEHOLDER: Replace with childhood/hometown photo */}
            <div className="rounded-lg overflow-hidden glass">
              <img
                src="https://picsum.photos/seed/namangan-village/400/250"
                alt="Namangan"
                className="w-full h-40 md:h-full object-cover" />
              
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <motion.div
            variants={fadeUp}
            className="glass rounded-xl p-6 text-center glow-green">
            
            <BriefcaseIcon
              className="w-6 h-6 mx-auto mb-3"
              style={{
                color: 'var(--color-green)'
              }} />
            
            <div
              className="font-mono text-3xl sm:text-4xl font-bold mb-1"
              style={{
                color: 'var(--color-text)'
              }}>
              
              {years}
              <span
                style={{
                  color: 'var(--color-green)'
                }}>
                
                +
              </span>
            </div>
            <div className="text-sm font-mono t-muted">
              {t('about.yearsExp')}
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="glass rounded-xl p-6 text-center glow-cyan">
            
            <CodeIcon
              className="w-6 h-6 mx-auto mb-3"
              style={{
                color: 'var(--color-cyan)'
              }} />
            
            <div
              className="font-mono text-3xl sm:text-4xl font-bold mb-1"
              style={{
                color: 'var(--color-text)'
              }}>
              
              {companies}
            </div>
            <div className="text-sm font-mono t-muted">
              {t('about.companies')}
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="glass rounded-xl p-6 text-center glow-green">
            
            <CpuIcon
              className="w-6 h-6 mx-auto mb-3"
              style={{
                color: 'var(--color-green)'
              }} />
            
            <div
              className="font-mono text-3xl sm:text-4xl font-bold mb-1"
              style={{
                color: 'var(--color-text)'
              }}>
              
              {techs}
              <span
                style={{
                  color: 'var(--color-green)'
                }}>
                
                +
              </span>
            </div>
            <div className="text-sm font-mono t-muted">
              {t('about.technologies')}
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="glass rounded-xl p-6 text-center glow-cyan">
            
            <BinaryIcon
              className="w-6 h-6 mx-auto mb-3"
              style={{
                color: 'var(--color-cyan)'
              }} />
            
            <div
              className="font-mono text-3xl sm:text-4xl font-bold mb-1"
              style={{
                color: 'var(--color-text)'
              }}>
              
              ∞
            </div>
            <div className="text-sm font-mono t-muted">
              {t('about.linesOfCode')}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>);

}