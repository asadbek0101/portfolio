import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/i18n';
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06
    }
  }
};
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut'
    }
  }
};
const techs = [
{
  name: 'React JS',
  icon: '⚛️',
  cat: 'Frontend',
  color: '#61dafb'
},
{
  name: 'ASP.NET Core',
  icon: '🔷',
  cat: 'Backend',
  color: 'var(--color-green)'
},
{
  name: 'Node.js',
  icon: '🟢',
  cat: 'Backend',
  color: 'var(--color-green)'
},
{
  name: 'Python',
  icon: '🐍',
  cat: 'Backend',
  color: 'var(--color-green)'
},
{
  name: 'Go',
  icon: '🔵',
  cat: 'Backend',
  color: 'var(--color-green)'
},
{
  name: 'Docker',
  icon: '🐳',
  cat: 'DevOps',
  color: '#2496ed'
},
{
  name: 'PostgreSQL',
  icon: '🐘',
  cat: 'Database',
  color: 'var(--color-orange)'
},
{
  name: 'Oracle',
  icon: '🔴',
  cat: 'Database',
  color: 'var(--color-orange)'
}];

export function TechStack() {
  const { t } = useLanguage();
  return (
    <section id="stack" className="relative z-10 py-24 px-4 sm:px-6">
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
            {t('stack.title')} <span className="t-muted">$</span>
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
            once: true,
            margin: '-50px'
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {techs.map((tech) =>
          <motion.div key={tech.name} variants={fadeUp}>
              <div
              className="glass rounded-xl p-5 border-l-[3px] h-full transition-all duration-300 hover:scale-[1.03] cursor-default"
              style={{
                borderLeftColor: tech.color
              }}>
              
                <div className="text-3xl mb-3">{tech.icon}</div>
                <h3
                className="font-mono text-base font-semibold mb-2"
                style={{
                  color: 'var(--color-text)'
                }}>
                
                  {tech.name}
                </h3>
                <span
                className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-medium"
                style={{
                  background: `color-mix(in srgb, ${tech.color} 15%, transparent)`,
                  color: tech.color
                }}>
                
                  {tech.cat}
                </span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}