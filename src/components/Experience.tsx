import React from 'react';
import { motion } from 'framer-motion';
import { BriefcaseIcon, BuildingIcon } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
export function Experience() {
  const { t } = useLanguage();
  const entries = [
  {
    companyKey: 'experience.scc.company',
    roleKey: 'experience.scc.role',
    periodKey: 'experience.scc.period',
    descKey: 'experience.scc.desc',
    current: true,
    tech: [
    'React JS',
    'TypeScript',
    'ASP.NET Core',
    'Docker',
    'PostgreSQL',
    'Oracle',
    'Python',
    'Go',
    'Node.js']

  },
  {
    companyKey: 'experience.kdb.company',
    roleKey: 'experience.kdb.role',
    periodKey: 'experience.kdb.period',
    descKey: 'experience.kdb.desc',
    current: false,
    tech: ['React JS', 'TypeScript']
  },
  {
    companyKey: 'experience.swiss.company',
    roleKey: 'experience.swiss.role',
    periodKey: 'experience.swiss.period',
    descKey: 'experience.swiss.desc',
    current: true,
    tech: [
    'Python',
    'React JS',
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'ASP.NET Core']

  }];

  return (
    <section id="experience" className="relative z-10 py-24 px-4 sm:px-6">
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
          className="mb-16">
          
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
            {t('experience.title')} <span className="t-muted">$</span>
            <span
              className="cursor-blink ml-1"
              style={{
                color: 'var(--color-green)'
              }}>
              
              _
            </span>
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{
              scaleY: 0
            }}
            whileInView={{
              scaleY: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px origin-top"
            style={{
              background:
              'linear-gradient(to bottom, var(--color-green), var(--color-cyan), transparent)'
            }} />
          

          {entries.map((entry, idx) => {
            const isRight = idx % 2 === 0;
            const Icon = idx === 2 ? BuildingIcon : BriefcaseIcon;
            return (
              <div
                key={idx}
                className={`relative ${idx < entries.length - 1 ? 'mb-16' : ''}`}>
                
                <div className="flex items-start md:justify-center">
                  <motion.div
                    initial={{
                      scale: 0
                    }}
                    whileInView={{
                      scale: 1
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2
                    }}
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        background: 'var(--color-base)',
                        border: `2px solid ${entry.current ? 'var(--color-green)' : 'var(--color-text-muted)'}`,
                        boxShadow: entry.current ?
                        '0 0 20px rgba(0,255,136,0.2)' :
                        'none'
                      }}>
                      
                      <div
                        className={`w-3 h-3 rounded-full ${entry.current ? 'animate-pulse' : ''}`}
                        style={{
                          background: entry.current ?
                          'var(--color-green)' :
                          'var(--color-text-muted)'
                        }} />
                      
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isRight ? 50 : -50
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3
                    }}
                    className={`ml-14 md:ml-0 ${isRight ? 'md:w-[calc(50%-2rem)] md:ml-[calc(50%+2rem)]' : 'md:w-[calc(50%-2rem)] md:mr-[calc(50%+2rem)]'}`}>
                    
                    <div
                      className={`glass rounded-xl p-6 ${entry.current ? 'glow-green' : ''}`}>
                      
                      <div className="flex items-center gap-3 mb-3">
                        <Icon
                          className="w-5 h-5 flex-shrink-0"
                          style={{
                            color: entry.current ?
                            'var(--color-green)' :
                            'var(--color-text-muted)'
                          }} />
                        
                        {entry.current &&
                        <span
                          className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold"
                          style={{
                            background: 'rgba(0,255,136,0.12)',
                            color: 'var(--color-green)',
                            border: '1px solid rgba(0,255,136,0.25)'
                          }}>
                          
                            {t('experience.current')}
                          </span>
                        }
                      </div>
                      <h3
                        className="font-mono text-xl font-bold mb-1"
                        style={{
                          color: 'var(--color-text)'
                        }}>
                        
                        {t(entry.companyKey)}
                      </h3>
                      <p
                        className="font-mono text-sm mb-2"
                        style={{
                          color: entry.current ?
                          'var(--color-green)' :
                          'var(--color-cyan)'
                        }}>
                        
                        {t(entry.roleKey)}
                      </p>
                      <p className="text-sm font-mono mb-3 t-muted">
                        {t(entry.periodKey)}
                      </p>
                      <p className="text-sm leading-relaxed t-muted mb-4">
                        {t(entry.descKey)}
                      </p>
                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tech.map((tech) =>
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono font-medium"
                          style={{
                            background: 'var(--color-border)',
                            color: 'var(--color-text-muted)'
                          }}>
                          
                            {tech}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>);

          })}
        </div>
      </div>
    </section>);

}