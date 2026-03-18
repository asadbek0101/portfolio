import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { QuoteIcon } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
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
const people = [
{
  id: '1',
  initials: 'OI',
  color: 'var(--color-green)'
},
{
  id: '2',
  initials: 'RS',
  color: 'var(--color-cyan)'
},
{
  id: '3',
  initials: 'OA',
  color: 'var(--color-orange)'
}];

export function Testimonials() {
  const { t } = useLanguage();
  return (
    <section id="testimonials" className="relative z-10 py-24 px-4 sm:px-6">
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
          className="mb-4">
          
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
            {t('testimonials.title')} <span className="t-muted">$</span>
            <span
              className="cursor-blink ml-1"
              style={{
                color: 'var(--color-green)'
              }}>
              
              _
            </span>
          </h2>
        </motion.div>
        <motion.p
          initial={{
            opacity: 0,
            y: 15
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
          className="text-lg mb-12 t-muted">
          
          {t('testimonials.subtitle')}
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {people.map((p) =>
          <motion.div key={p.id} variants={fadeUp}>
              <div className="glass rounded-xl p-6 h-full flex flex-col transition-all duration-300 hover:scale-[1.02]">
                <QuoteIcon
                className="w-8 h-8 mb-4 opacity-30"
                style={{
                  color: p.color
                }} />
              
                <p className="text-sm leading-relaxed mb-6 flex-1 italic t-muted">
                  "{t(`testimonials.${p.id}.text`)}"
                </p>
                <div
                className="flex items-center gap-3 pt-4"
                style={{
                  borderTop: '1px solid var(--color-border)'
                }}>
                
                  <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-mono font-bold"
                  style={{
                    background: `color-mix(in srgb, ${p.color} 20%, transparent)`,
                    color: p.color
                  }}>
                  
                    {p.initials}
                  </div>
                  <div>
                    <div
                    className="font-mono text-sm font-semibold"
                    style={{
                      color: 'var(--color-text)'
                    }}>
                    
                      {t(`testimonials.${p.id}.name`)}
                    </div>
                    <div className="text-xs t-muted">
                      {t(`testimonials.${p.id}.role`)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}