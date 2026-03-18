import React, { useRef } from 'react';
import { XIcon, PrinterIcon } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
interface CVGeneratorProps {
  open: boolean;
  onClose: () => void;
}
const cvStyles = [
'* { margin: 0; padding: 0; box-sizing: border-box; }',
"body { font-family: 'Inter', sans-serif; color: #1a1a2e; background: #fff; padding: 40px; font-size: 11px; line-height: 1.5; }",
'.cv-container { max-width: 800px; margin: 0 auto; }',
'.cv-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #00b368; }',
'.cv-name { font-size: 28px; font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }',
'.cv-role { font-size: 14px; color: #00b368; font-weight: 500; margin-bottom: 8px; }',
'.cv-contact { display: flex; gap: 16px; flex-wrap: wrap; }',
'.cv-contact span { font-size: 10px; color: #6b7280; }',
'.cv-two-col { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }',
'.cv-section { margin-bottom: 20px; }',
'.cv-section-title { font-size: 13px; font-weight: 700; color: #00b368; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; padding-bottom: 4px; border-bottom: 1px solid #e5e7eb; }',
'.cv-summary { color: #374151; font-size: 11px; line-height: 1.6; }',
'.cv-exp-item { margin-bottom: 14px; }',
'.cv-exp-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2px; }',
'.cv-exp-company { font-weight: 700; font-size: 12px; color: #1a1a2e; }',
'.cv-exp-period { font-size: 10px; color: #6b7280; }',
'.cv-exp-role { font-size: 11px; color: #00b368; font-weight: 500; margin-bottom: 3px; }',
'.cv-exp-desc { font-size: 10.5px; color: #4b5563; line-height: 1.5; }',
'.cv-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 5px; }',
'.cv-tag { background: #f3f4f6; color: #6b7280; padding: 1px 6px; border-radius: 3px; font-size: 9px; }',
'.cv-edu-item { margin-bottom: 8px; }',
'.cv-edu-header { display: flex; justify-content: space-between; align-items: baseline; }',
'.cv-edu-name { font-weight: 600; font-size: 11px; }',
'.cv-edu-period { font-size: 10px; color: #6b7280; }',
'.cv-edu-full { font-size: 10px; color: #6b7280; }',
'.cv-skill-group { margin-bottom: 8px; }',
'.cv-skill-label { font-weight: 600; font-size: 10.5px; margin-bottom: 2px; }',
'.cv-skill-value { font-size: 10px; color: #4b5563; }',
'.cv-lang { font-size: 10.5px; color: #374151; margin-bottom: 4px; }',
'@media print { body { padding: 20px; } }'].
join('\n');
const sccTech = [
'React JS',
'TypeScript',
'ASP.NET Core',
'Docker',
'PostgreSQL',
'Oracle',
'Python',
'Go',
'Node.js'];

const kdbTech = ['React JS', 'TypeScript'];
const swissTech = [
'Python',
'React JS',
'Node.js',
'TypeScript',
'PostgreSQL',
'ASP.NET Core'];

const s = (props: Record<string, string | number>) =>
props as React.CSSProperties;
export function CVGenerator({ open, onClose }: CVGeneratorProps) {
  const { t } = useLanguage();
  const cvRef = useRef<HTMLDivElement>(null);
  const handlePrint = () => {
    const content = cvRef.current;
    if (!content) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    const fontLink =
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
    const htmlParts = [
    '<!DOCTYPE html><html><head>',
    '<title>Asadbek Rejabboyev - CV</title>',
    '<link href="' + fontLink + '" rel="stylesheet">',
    '<style>{`' + cvStyles + '`}</style>',
    '</head><body>',
    content.innerHTML,
    '</body></html>'];

    printWindow.document.write(htmlParts.join(''));
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 600);
  };
  if (!open) return null;
  const expItems = [
  {
    company: t('experience.scc.company'),
    role: t('experience.scc.role'),
    period: t('experience.scc.period'),
    desc: t('cv.scc.desc'),
    tech: sccTech
  },
  {
    company: t('experience.kdb.company'),
    role: t('experience.kdb.role'),
    period: t('experience.kdb.period'),
    desc: t('cv.kdb.desc'),
    tech: kdbTech
  },
  {
    company: t('experience.swiss.company'),
    role: t('cv.swiss.role'),
    period: t('experience.swiss.period'),
    desc: t('cv.swiss.desc'),
    tech: swissTech
  }];

  const eduItems = [
  {
    name: t('education.tuit.name'),
    full: t('education.tuit.full'),
    period: t('education.tuit.period')
  },
  {
    name: t('education.pdp.name'),
    full: t('education.pdp.full'),
    period: t('education.pdp.period')
  },
  {
    name: t('education.mohirdev.name'),
    full: t('education.mohirdev.full'),
    period: t('education.mohirdev.period')
  },
  {
    name: t('education.college.name'),
    full: t('education.college.full'),
    period: t('education.college.period')
  }];

  const skills = [
  {
    label: 'Frontend',
    value: 'React JS, TypeScript, JavaScript, HTML/CSS'
  },
  {
    label: 'Backend',
    value: 'Python, ASP.NET Core, Node.js, Go'
  },
  {
    label: 'Database',
    value: 'PostgreSQL, Oracle'
  },
  {
    label: 'DevOps & Tools',
    value: 'Docker, Git, CI/CD, Windows Server, Linux Server'
  },
  {
    label: 'Other',
    value: 'AI/ML, Arduino, Clean Architecture'
  }];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto py-8 px-4"
      style={{
        background: 'rgba(0,0,0,0.85)'
      }}>
      
      {/* Controls */}
      <div className="fixed top-4 right-4 z-[110] flex gap-2">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm font-semibold transition-all hover:scale-105"
          style={{
            background: 'var(--color-green)',
            color: '#fff'
          }}>
          
          <PrinterIcon className="w-4 h-4" />
          {t('cv.download')}
        </button>
        <button
          onClick={onClose}
          className="p-2 rounded-lg glass text-white hover:scale-105 transition-transform"
          aria-label="Close">
          
          <XIcon className="w-5 h-5" />
        </button>
      </div>

      {/* CV Preview */}
      <div className="w-full max-w-[850px] bg-white rounded-xl shadow-2xl overflow-hidden my-8">
        <div ref={cvRef}>
          <div
            className="cv-container"
            style={s({
              padding: '40px',
              fontFamily: "'Inter', sans-serif",
              color: '#1a1a2e',
              fontSize: '11px',
              lineHeight: '1.5'
            })}>
            
            {/* Header */}
            <div
              className="cv-header"
              style={s({
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '24px',
                paddingBottom: '16px',
                borderBottom: '2px solid #00b368'
              })}>
              
              <div>
                <div
                  className="cv-name"
                  style={s({
                    fontSize: '28px',
                    fontWeight: '700',
                    color: '#1a1a2e',
                    marginBottom: '4px'
                  })}>
                  
                  {t('hero.name')}
                </div>
                <div
                  className="cv-role"
                  style={s({
                    fontSize: '14px',
                    color: '#00b368',
                    fontWeight: '500',
                    marginBottom: '8px'
                  })}>
                  
                  {t('hero.role')}
                </div>
                <div
                  className="cv-contact"
                  style={s({
                    display: 'flex',
                    gap: '16px',
                    flexWrap: 'wrap'
                  })}>
                  
                  <span
                    style={s({
                      fontSize: '10px',
                      color: '#6b7280'
                    })}>
                    
                    Tashkent, Uzbekistan
                  </span>
                  <span
                    style={s({
                      fontSize: '10px',
                      color: '#6b7280'
                    })}>
                    
                    asadbek@example.com
                  </span>
                  <span
                    style={s({
                      fontSize: '10px',
                      color: '#6b7280'
                    })}>
                    
                    github.com/asadbek
                  </span>
                  <span
                    style={s({
                      fontSize: '10px',
                      color: '#6b7280'
                    })}>
                    
                    t.me/asadbek
                  </span>
                </div>
              </div>
            </div>

            <div
              className="cv-two-col"
              style={s({
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: '30px'
              })}>
              
              {/* Left Column */}
              <div>
                {/* Summary */}
                <div
                  className="cv-section"
                  style={s({
                    marginBottom: '20px'
                  })}>
                  
                  <div
                    className="cv-section-title"
                    style={s({
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#00b368',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '10px',
                      paddingBottom: '4px',
                      borderBottom: '1px solid #e5e7eb'
                    })}>
                    
                    {t('cv.summary')}
                  </div>
                  <p
                    className="cv-summary"
                    style={s({
                      color: '#374151',
                      fontSize: '11px',
                      lineHeight: '1.6'
                    })}>
                    
                    {t('cv.summaryText')}
                  </p>
                </div>

                {/* Experience */}
                <div
                  className="cv-section"
                  style={s({
                    marginBottom: '20px'
                  })}>
                  
                  <div
                    className="cv-section-title"
                    style={s({
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#00b368',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '10px',
                      paddingBottom: '4px',
                      borderBottom: '1px solid #e5e7eb'
                    })}>
                    
                    {t('cv.experience')}
                  </div>
                  {expItems.map((exp) =>
                  <div
                    key={exp.company}
                    className="cv-exp-item"
                    style={s({
                      marginBottom: '14px'
                    })}>
                    
                      <div
                      className="cv-exp-header"
                      style={s({
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginBottom: '2px'
                      })}>
                      
                        <span
                        className="cv-exp-company"
                        style={s({
                          fontWeight: '700',
                          fontSize: '12px'
                        })}>
                        
                          {exp.company}
                        </span>
                        <span
                        className="cv-exp-period"
                        style={s({
                          fontSize: '10px',
                          color: '#6b7280'
                        })}>
                        
                          {exp.period}
                        </span>
                      </div>
                      <div
                      className="cv-exp-role"
                      style={s({
                        fontSize: '11px',
                        color: '#00b368',
                        fontWeight: '500',
                        marginBottom: '3px'
                      })}>
                      
                        {exp.role}
                      </div>
                      <p
                      className="cv-exp-desc"
                      style={s({
                        fontSize: '10.5px',
                        color: '#4b5563'
                      })}>
                      
                        {exp.desc}
                      </p>
                      <div
                      className="cv-tags"
                      style={s({
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '4px',
                        marginTop: '5px'
                      })}>
                      
                        {exp.tech.map((tech) =>
                      <span
                        key={tech}
                        className="cv-tag"
                        style={s({
                          background: '#f3f4f6',
                          color: '#6b7280',
                          padding: '1px 6px',
                          borderRadius: '3px',
                          fontSize: '9px'
                        })}>
                        
                            {tech}
                          </span>
                      )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column */}
              <div>
                {/* Skills */}
                <div
                  className="cv-section"
                  style={s({
                    marginBottom: '20px'
                  })}>
                  
                  <div
                    className="cv-section-title"
                    style={s({
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#00b368',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '10px',
                      paddingBottom: '4px',
                      borderBottom: '1px solid #e5e7eb'
                    })}>
                    
                    {t('cv.skills')}
                  </div>
                  {skills.map((skill) =>
                  <div
                    key={skill.label}
                    className="cv-skill-group"
                    style={s({
                      marginBottom: '8px'
                    })}>
                    
                      <div
                      className="cv-skill-label"
                      style={s({
                        fontWeight: '600',
                        fontSize: '10.5px',
                        marginBottom: '2px'
                      })}>
                      
                        {skill.label}
                      </div>
                      <div
                      className="cv-skill-value"
                      style={s({
                        fontSize: '10px',
                        color: '#4b5563'
                      })}>
                      
                        {skill.value}
                      </div>
                    </div>
                  )}
                </div>

                {/* Education */}
                <div
                  className="cv-section"
                  style={s({
                    marginBottom: '20px'
                  })}>
                  
                  <div
                    className="cv-section-title"
                    style={s({
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#00b368',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '10px',
                      paddingBottom: '4px',
                      borderBottom: '1px solid #e5e7eb'
                    })}>
                    
                    {t('cv.education')}
                  </div>
                  {eduItems.map((edu) =>
                  <div
                    key={edu.name}
                    className="cv-edu-item"
                    style={s({
                      marginBottom: '8px'
                    })}>
                    
                      <div
                      className="cv-edu-header"
                      style={s({
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline'
                      })}>
                      
                        <span
                        className="cv-edu-name"
                        style={s({
                          fontWeight: '600',
                          fontSize: '11px'
                        })}>
                        
                          {edu.name}
                        </span>
                        <span
                        className="cv-edu-period"
                        style={s({
                          fontSize: '10px',
                          color: '#6b7280'
                        })}>
                        
                          {edu.period}
                        </span>
                      </div>
                      <div
                      className="cv-edu-full"
                      style={s({
                        fontSize: '10px',
                        color: '#6b7280'
                      })}>
                      
                        {edu.full}
                      </div>
                    </div>
                  )}
                </div>

                {/* Languages */}
                <div className="cv-section">
                  <div
                    className="cv-section-title"
                    style={s({
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#00b368',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '10px',
                      paddingBottom: '4px',
                      borderBottom: '1px solid #e5e7eb'
                    })}>
                    
                    {t('cv.languages')}
                  </div>
                  <div
                    className="cv-lang"
                    style={s({
                      fontSize: '10.5px',
                      color: '#374151',
                      marginBottom: '4px'
                    })}>
                    
                    {t('cv.uzbek')}
                  </div>
                  <div
                    className="cv-lang"
                    style={s({
                      fontSize: '10.5px',
                      color: '#374151',
                      marginBottom: '4px'
                    })}>
                    
                    {t('cv.russian')}
                  </div>
                  <div
                    className="cv-lang"
                    style={s({
                      fontSize: '10.5px',
                      color: '#374151',
                      marginBottom: '4px'
                    })}>
                    
                    {t('cv.english')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}