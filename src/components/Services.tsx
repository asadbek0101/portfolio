import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  GlobeIcon,
  ServerIcon,
  BrainCircuitIcon,
  DatabaseIcon,
  ContainerIcon,
  CpuIcon } from
'lucide-react';
import { useLanguage } from '../lib/i18n';
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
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
      duration: 0.45,
      ease: 'easeOut'
    }
  }
};
const serviceKeys = [
{
  icon: GlobeIcon,
  titleKey: 'services.web.title',
  descKey: 'services.web.desc',
  accent: 'cyan'
},
{
  icon: ServerIcon,
  titleKey: 'services.backend.title',
  descKey: 'services.backend.desc',
  accent: 'green'
},
{
  icon: BrainCircuitIcon,
  titleKey: 'services.ai.title',
  descKey: 'services.ai.desc',
  accent: 'orange'
},
{
  icon: DatabaseIcon,
  titleKey: 'services.db.title',
  descKey: 'services.db.desc',
  accent: 'cyan'
},
{
  icon: ContainerIcon,
  titleKey: 'services.devops.title',
  descKey: 'services.devops.desc',
  accent: 'green'
},
{
  icon: CpuIcon,
  titleKey: 'services.iot.title',
  descKey: 'services.iot.desc',
  accent: 'orange'
}];

export function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="relative z-10 py-24 px-4 sm:px-6">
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
            {t('services.title')} <span className="t-muted">$</span>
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
          
          {t('services.subtitle')}
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-50px'
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {serviceKeys.map((s) => {
            const Icon = s.icon;
            const accentVar =
            s.accent === 'green' ?
            '--color-green' :
            s.accent === 'cyan' ?
            '--color-cyan' :
            '--color-orange';
            return (
              <motion.div key={s.titleKey} variants={fadeUp}>
                <div
                  className="glass rounded-xl p-6 h-full border-t-[3px] transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    borderTopColor: `var(${accentVar})`
                  }}>
                  
                  <Icon
                    className="w-7 h-7 mb-4"
                    style={{
                      color: `var(${accentVar})`
                    }} />
                  
                  <h3
                    className="font-mono text-base font-bold mb-2"
                    style={{
                      color: 'var(--color-text)'
                    }}>
                    
                    {t(s.titleKey)}
                  </h3>
                  <p className="text-sm leading-relaxed t-muted">
                    {t(s.descKey)}
                  </p>
                </div>
              </motion.div>);

          })}
        </motion.div>
      </div>
    </section>);

}