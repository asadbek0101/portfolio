import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/i18n';
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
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
const items = [
{
  key: 'school',
  icon: '🏫',
  accent: 'text-muted'
},
{
  key: 'dimi',
  icon: '📐',
  accent: 'text-muted'
},
{
  key: 'college',
  icon: '🔧',
  accent: 'cyan'
},
{
  key: 'tuit',
  icon: '🎓',
  accent: 'green'
},
{
  key: 'pdp',
  icon: '💻',
  accent: 'green'
},
{
  key: 'mohirdev',
  icon: '📚',
  accent: 'cyan'
}];

export function Education() {
  const { t } = useLanguage();
  return (
    <section id="education" className="relative z-10 py-24 px-4 sm:px-6">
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
            {t('education.title')} <span className="t-muted">$</span>
            <span
              className="cursor-blink ml-1"
              style={{
                color: 'var(--color-green)'
              }}>
              
              _
            </span>
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {items.map((item) => {
            const accentColor =
            item.accent === 'green' ?
            'var(--color-green)' :
            item.accent === 'cyan' ?
            'var(--color-cyan)' :
            'var(--color-text-muted)';
            return (
              <motion.div key={item.key} variants={fadeUp}>
                <div className="relative rounded-xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full">
                  <div className="gradient-border glass rounded-xl p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-3xl">{item.icon}</div>
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-mono font-medium"
                        style={{
                          background: 'var(--color-border)',
                          color: accentColor
                        }}>
                        
                        {t(`education.${item.key}.period`)}
                      </span>
                    </div>
                    <h3
                      className="font-mono text-lg font-bold mb-1"
                      style={{
                        color: 'var(--color-text)'
                      }}>
                      
                      {t(`education.${item.key}.name`)}
                    </h3>
                    <p
                      className="text-sm font-mono mb-3"
                      style={{
                        color: accentColor
                      }}>
                      
                      {t(`education.${item.key}.full`)}
                    </p>
                    <p className="text-sm mt-auto t-muted">
                      {t(`education.${item.key}.desc`)}
                    </p>
                  </div>
                </div>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </section>);

}