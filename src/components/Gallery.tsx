import React, { useState, Children, lazy } from 'react';
import { motion } from 'framer-motion';
import { ImageIcon, VideoIcon, XIcon } from 'lucide-react';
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
    y: 20,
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
// PLACEHOLDER: Replace these URLs with your actual images
const photos = [
{
  src: 'https://picsum.photos/seed/asadbek-1/600/400',
  alt: 'At the office'
},
{
  src: 'https://picsum.photos/seed/asadbek-2/600/400',
  alt: 'Coding session'
},
{
  src: 'https://picsum.photos/seed/asadbek-3/400/600',
  alt: 'Conference talk'
},
{
  src: 'https://picsum.photos/seed/asadbek-4/600/400',
  alt: 'Team photo'
},
{
  src: 'https://picsum.photos/seed/asadbek-5/400/600',
  alt: 'Workspace setup'
},
{
  src: 'https://picsum.photos/seed/asadbek-6/600/400',
  alt: 'Hackathon'
},
{
  src: 'https://picsum.photos/seed/asadbek-7/600/400',
  alt: 'Arduino project'
},
{
  src: 'https://picsum.photos/seed/asadbek-8/600/400',
  alt: 'Namangan hometown'
}];

// PLACEHOLDER: Replace with your actual YouTube video IDs
const videos = [
{
  id: 'dQw4w9WgXcQ',
  title: 'My Developer Journey'
},
{
  id: 'dQw4w9WgXcQ',
  title: 'Building with Python & AI'
},
{
  id: 'dQw4w9WgXcQ',
  title: 'Arduino IoT Project Demo'
}];

export function Gallery() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<'photos' | 'videos'>('photos');
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <section id="gallery" className="relative z-10 py-24 px-4 sm:px-6">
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
            {t('gallery.title')} <span className="t-muted">$</span>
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
          
          {t('gallery.subtitle')}
        </motion.p>

        {/* Tabs */}
        <div className="flex gap-2 mb-10">
          <button
            onClick={() => setTab('photos')}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-mono font-semibold transition-all duration-200"
            style={
            tab === 'photos' ?
            {
              background: 'var(--color-green)',
              color: 'var(--color-base)'
            } :
            {
              background: 'var(--color-border)',
              color: 'var(--color-text-muted)'
            }
            }>
            
            <ImageIcon className="w-4 h-4" />
            {t('gallery.photos')}
          </button>
          <button
            onClick={() => setTab('videos')}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-mono font-semibold transition-all duration-200"
            style={
            tab === 'videos' ?
            {
              background: 'var(--color-cyan)',
              color: 'var(--color-base)'
            } :
            {
              background: 'var(--color-border)',
              color: 'var(--color-text-muted)'
            }
            }>
            
            <VideoIcon className="w-4 h-4" />
            {t('gallery.videos')}
          </button>
        </div>

        {/* Photos grid */}
        {tab === 'photos' &&
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="columns-2 md:columns-3 gap-4 space-y-4">
          
            {photos.map((photo, idx) =>
          <motion.div
            key={idx}
            variants={fadeUp}
            className="break-inside-avoid">
            
                <button
              onClick={() => setLightbox(photo.src)}
              className="w-full rounded-xl overflow-hidden glass transition-all duration-300 hover:scale-[1.02] hover:glow-green block">
              
                  {/* PLACEHOLDER: Replace src with your actual photo */}
                  <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-auto object-cover"
                loading="lazy" />
              
                </button>
              </motion.div>
          )}
          </motion.div>
        }

        {/* Videos grid */}
        {tab === 'videos' &&
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
            {videos.map((video, idx) =>
          <motion.div key={idx} variants={fadeUp}>
                <div className="glass rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:glow-cyan">
                  {/* PLACEHOLDER: Replace video ID with your actual YouTube video */}
                  <div
                className="relative w-full"
                style={{
                  paddingBottom: '56.25%'
                }}>
                
                    <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen />
                
                  </div>
                  <div className="p-4">
                    <h3
                  className="font-mono text-sm font-semibold"
                  style={{
                    color: 'var(--color-text)'
                  }}>
                  
                      {video.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
          )}
          </motion.div>
        }
      </div>

      {/* Lightbox */}
      {lightbox &&
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{
          background: 'rgba(0,0,0,0.9)'
        }}
        onClick={() => setLightbox(null)}>
        
          <button
          className="absolute top-6 right-6 p-2 rounded-full glass text-white hover:scale-110 transition-transform"
          onClick={() => setLightbox(null)}
          aria-label="Close">
          
            <XIcon className="w-6 h-6" />
          </button>
          <img
          src={lightbox}
          alt="Full size"
          className="max-w-full max-h-[85vh] rounded-xl object-contain"
          onClick={(e) => e.stopPropagation()} />
        
        </div>
      }
    </section>);

}