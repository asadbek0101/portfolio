import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { ExternalLinkIcon, FolderIcon } from 'lucide-react';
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
const projects = [
{
  id: '1',
  tech: ['React', 'ASP.NET Core', 'PostgreSQL', 'Docker'],
  filter: 'enterprise',
  img: 'https://picsum.photos/seed/banking-portal/600/340'
},
{
  id: '2',
  tech: ['React', 'Node.js', 'PostgreSQL'],
  filter: 'webapp',
  img: 'https://picsum.photos/seed/ecommerce-app/600/340'
},
{
  id: '3',
  tech: ['React', 'ASP.NET Core', 'Oracle'],
  filter: 'enterprise',
  img: 'https://picsum.photos/seed/hr-system/600/340'
},
{
  id: '4',
  tech: ['React', 'Node.js', 'Go'],
  filter: 'webapp',
  img: 'https://picsum.photos/seed/chat-app/600/340'
},
{
  id: '5',
  tech: ['Go', 'Docker', 'PostgreSQL'],
  filter: 'backend',
  img: 'https://picsum.photos/seed/api-gateway/600/340'
},
{
  id: '6',
  tech: ['React', 'Python', 'PostgreSQL'],
  filter: 'data',
  img: 'https://picsum.photos/seed/ai-dashboard/600/340'
}];

const filterKeys = ['all', 'enterprise', 'webapp', 'backend', 'data'];
export function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const filtered =
  filter === 'all' ? projects : projects.filter((p) => p.filter === filter);
  return (
    <section id="projects" className="relative z-10 py-24 px-4 sm:px-6">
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
            {t('projects.title')} <span className="t-muted">$</span>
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
          className="text-lg mb-8 t-muted">
          
          {t('projects.subtitle')}
        </motion.p>

        <div className="flex flex-wrap gap-2 mb-10">
          {filterKeys.map((f) =>
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200"
            style={
            filter === f ?
            {
              background: 'var(--color-green)',
              color: 'var(--color-base)'
            } :
            {
              background: 'var(--color-border)',
              color: 'var(--color-text-muted)'
            }
            }>
            
              {t(`projects.${f}`)}
            </button>
          )}
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          key={filter}>
          
          {filtered.map((p) =>
          <motion.div key={p.id} variants={fadeUp}>
              <div className="glass rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:scale-[1.02] hover:glow-green">
                {/* PLACEHOLDER: Replace with project screenshot */}
                <div className="relative h-40 overflow-hidden">
                  <img
                  src={p.img}
                  alt={t(`projects.${p.id}.name`)}
                  className="w-full h-full object-cover" />
                
                  <div
                  className="absolute inset-0"
                  style={{
                    background:
                    'linear-gradient(to top, var(--color-surface), transparent)'
                  }} />
                
                  <ExternalLinkIcon className="absolute top-3 right-3 w-4 h-4 t-muted" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3
                  className="font-mono text-base font-bold mb-2"
                  style={{
                    color: 'var(--color-text)'
                  }}>
                  
                    {t(`projects.${p.id}.name`)}
                  </h3>
                  <p className="text-sm leading-relaxed t-muted mb-4 flex-1">
                    {t(`projects.${p.id}.desc`)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((tech) =>
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[10px] font-mono"
                    style={{
                      background: 'var(--color-border)',
                      color: 'var(--color-text-muted)'
                    }}>
                    
                        {tech}
                      </span>
                  )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}