import React from 'react'
import { motion } from 'framer-motion'
import { HeartIcon, MessageIcon, InstagramIcon } from '../shared/Icons'
import SectionHeading from '../shared/SectionHeading'

import img3 from '../../assets/3.PNG'
import img8 from '../../assets/8.PNG'
import img16 from '../../assets/16.PNG'
import img15 from '../../assets/15.PNG'
import img17 from '../../assets/17.PNG'
import img14 from '../../assets/14.PNG'

const posts = [
  { src: img16, likes: '2.4k', caption: 'The Classic Falooda — timeless rose & saffron perfection ✨' },
  { src: img3, likes: '1.8k', caption: 'The Royal Rose Falooda — pure rose bliss in every sip 🌹' },
  { src: img17, likes: '3.1k', caption: 'Premium ice cream scoop — pure creamy indulgence 🍦' },
  { src: img8, likes: '1.2k', caption: 'The Crunchy Oreo Falooda — cookies & cream dream 🍪' },
  { src: img15, likes: '2.7k', caption: 'The Paan Gulkand Special — refreshingly unique 💚' },
  { src: img14, likes: '0.9k', caption: 'The Kesar Badam Special — saffron & almond royalty 🌰' },
]

export default function InstagramFeed() {
  return (
    <section className="bg-[var(--color-ivory)] py-20 md:py-28" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <SectionHeading title="From Our Instagram" subtitle="Follow @mr.faludawala" alignment="center" />
        <p className="-mt-6 mb-10 text-center text-sm text-[var(--color-espresso)]/50">
          Tag us for a chance to be featured
        </p>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-6">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              className="group relative cursor-pointer overflow-hidden rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={post.src}
                  alt={post.caption}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 watermark-hide"
                  loading="lazy"
                />
              </div>

              <div className="absolute inset-0 rounded-xl ring-0 transition-all duration-400 group-hover:ring-2 group-hover:ring-[var(--color-saffron-gold)]/40" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-gradient-to-t from-[var(--color-espresso)]/80 to-transparent px-3 py-4 transition-all duration-400 group-hover:translate-y-0">
                <p className="text-xs font-medium text-white/90 line-clamp-1">{post.caption}</p>
                <div className="mt-1 flex items-center gap-3 text-white/60">
                  <span className="flex items-center gap-1 text-[10px]"><HeartIcon size={10} /> {post.likes}</span>
                  <span className="flex items-center gap-1 text-[10px]"><MessageIcon size={10} /></span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/mr.faludawala?utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-espresso)]/20 px-6 py-3 font-semibold text-[var(--color-espresso)] transition-all duration-300 hover:border-[var(--color-burgundy)] hover:bg-[var(--color-burgundy)] hover:text-white"
          >
            <InstagramIcon size={20} />
            <span>Follow @mr.faludawala</span>
          </a>
        </div>
      </div>
    </section>
  )
}
