import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CloseIcon, ZoomIcon, InstagramIcon } from '../components/shared/Icons'
import SectionHeading from '../components/shared/SectionHeading'

import img2 from '../assets/2.PNG'
import img3 from '../assets/3.PNG'
import img4 from '../assets/4.PNG'
import img5 from '../assets/5.PNG'
import img6 from '../assets/6.PNG'
import img7 from '../assets/7.PNG'
import img8 from '../assets/8.PNG'
import img9 from '../assets/9.PNG'
import img10 from '../assets/10.PNG'
import img11 from '../assets/11.PNG'
import img12 from '../assets/12.PNG'
import img13 from '../assets/13.PNG'
import img14 from '../assets/14.PNG'
import img15 from '../assets/15.PNG'
import img16 from '../assets/16.PNG'
import img17 from '../assets/17.PNG'
import img18 from '../assets/18.PNG'

const ALL_IMAGES = [
  { id: 2, src: img2, alt: 'The Loaded Mango Falooda' },
  { id: 3, src: img3, alt: 'The Royal Rose Falooda' },
  { id: 4, src: img4, alt: 'The Dry Fruits Maharaja Falooda' },
  { id: 5, src: img5, alt: 'The Black Currant Blast Falooda' },
  { id: 6, src: img6, alt: 'The Classic Chocolate Falooda' },
  { id: 7, src: img7, alt: 'The Lotus Biscoff Magic Falooda' },
  { id: 8, src: img8, alt: 'The Crunchy Oreo Falooda' },
  { id: 9, src: img9, alt: 'The Tender Coconut Cloud Falooda' },
  { id: 10, src: img10, alt: 'The Belgian Choco Blast Falooda' },
  { id: 11, src: img11, alt: 'The Strawberry Special Falooda' },
  { id: 12, src: img12, alt: 'The Sitafal Special Falooda' },
  { id: 13, src: img13, alt: 'The Kesar Pista Special Falooda' },
  { id: 14, src: img14, alt: 'The Kesar Badam Special Falooda' },
  { id: 15, src: img15, alt: 'The Paan Gulkand Special Falooda' },
  { id: 16, src: img16, alt: 'The Classic Falooda' },
  { id: 17, src: img17, alt: 'Mr. Faludawala Premium Ice Cream Scoop' },
  { id: 18, src: img18, alt: 'Artisanal Preparation Ingredients Showcase' },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const openLightbox = (img) => {
    setSelectedImage(img)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <div className="pt-20">
      <section className="py-12 md:py-16">
        <div className="container text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-saffron-gold)]">
            Visual Feast
          </span>
          <h1 className="font-['Cormorant_Garamond'] text-3xl font-bold text-[var(--color-burgundy)] md:text-5xl">
            Our Dessert Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-espresso)]/60 md:text-base">
            A curated visual showcase of our premium pure-veg faloodas and ice cream scoop offerings.
          </p>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {ALL_IMAGES.map((img) => (
              <motion.div
                key={img.id}
                className="group relative cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                onClick={() => openLightbox(img)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 watermark-hide"
                    loading="lazy"
                  />
                </div>

                <div className="absolute inset-0 rounded-xl ring-0 transition-all duration-400 group-hover:ring-2 group-hover:ring-[var(--color-saffron-gold)]/40" />

                <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-gradient-to-t from-[var(--color-espresso)]/80 to-transparent p-4 transition-all duration-400 group-hover:translate-y-0">
                  <p className="flex items-center gap-1.5">
                    <ZoomIcon size={14} className="shrink-0 text-[var(--color-saffron-gold)]" />
                    <span className="text-sm font-medium text-white">{img.alt}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[var(--color-ivory)] to-white py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-lg rounded-2xl border border-[var(--color-saffron-gold)]/10 bg-white/80 p-8 text-center shadow-lg backdrop-blur-sm md:p-12">
            <InstagramIcon size={36} className="mx-auto mb-4 text-[var(--color-espresso)]/30" />
            <h2 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[var(--color-burgundy)] md:text-3xl">
              Craving More Royal Indulgence?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-espresso)]/60">
              We share daily aesthetic stories, client reels, and new flavor launches on our social handles.
            </p>
            <a
              href="https://www.instagram.com/mr.faludawala?utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-burgundy)] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[var(--color-rose-pink)] hover:shadow-lg"
            >
              <span>Follow us on Instagram</span>
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:bg-white/20"
              onClick={closeLightbox}
              aria-label="Close Lightbox"
            >
              <CloseIcon size={24} />
            </button>
            <motion.div
              className="max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[70vh] w-full object-contain watermark-hide" />
              <div className="flex items-center justify-between border-t border-[var(--color-espresso)]/5 px-6 py-4">
                <h3 className="font-['Cormorant_Garamond'] text-lg font-bold text-[var(--color-espresso)]">
                  {selectedImage.alt}
                </h3>
                <span className="rounded-full border border-green-500/20 px-3 py-1 text-xs font-semibold text-green-700">
                  100% Pure Veg
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
