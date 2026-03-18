import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { AwardIcon } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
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
const certs = [
{
  id: '1',
  year: '2023'
},
{
  id: '2',
  year: '2023'
},
{
  id: '3',
  year: '2022'
},
{
  id: '4',
  year: '2022'
}];

export function Certificates() {
  const { t } = useLanguage();
  return (
    <section id="certificates" className="relative z-10 py-24 px-4 sm:px-6">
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
            {t('certificates.title')} <span className="t-muted">$</span>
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
          className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          {certs.map((c) =>
          <motion.div key={c.id} variants={fadeUp}>
              <div className="glass rounded-xl p-6 h-full flex items-start gap-4 transition-all duration-300 hover:scale-[1.02]">
                <div
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(0,255,136,0.1)'
                }}>
                
                  <AwardIcon
                  className="w-6 h-6"
                  style={{
                    color: 'var(--color-green)'
                  }} />
                
                </div>
                <div className="flex-1">
                  <h3
                  className="font-mono text-sm font-bold mb-1"
                  style={{
                    color: 'var(--color-text)'
                  }}>
                  
                    {t(`certificates.${c.id}.name`)}
                  </h3>
                  <p className="text-xs t-muted font-mono">
                    {t(`certificates.${c.id}.org`)}
                  </p>
                  <span
                  className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-mono"
                  style={{
                    background: 'var(--color-border)',
                    color: 'var(--color-text-muted)'
                  }}>
                  
                    {c.year}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}