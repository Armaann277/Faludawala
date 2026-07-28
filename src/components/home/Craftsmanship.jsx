import React from 'react'
import { motion } from 'framer-motion'
import { BadgeIcon, SparkleIcon, ChefHatIcon, GrainIcon } from '../shared/Icons'
import SectionHeading from '../shared/SectionHeading'
import prepImg from '../../assets/18.PNG'

const values = [
  {
    icon: <GrainIcon size={28} />,
    title: '100% Pure Veg',
    desc: 'Every ingredient we use is strictly vegetarian. No compromises, no shortcuts.',
  },
  {
    icon: <ChefHatIcon size={28} />,
    title: 'Handcrafted Daily',
    desc: 'Prepared fresh in small batches. We believe in quality over mass production.',
  },
  {
    icon: <SparkleIcon size={28} />,
    title: 'Premium Ingredients',
    desc: 'Real saffron, pure rose extract, hand-selected nuts — only the finest goes in.',
  },
  {
    icon: <BadgeIcon size={28} />,
    title: 'Royal Recipes',
    desc: 'Inspired by traditional Indian dessert heritage, reimagined for modern palates.',
  },
]

export default function Craftsmanship() {
  return (
    <section className="bg-white py-20 md:py-28" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <SectionHeading title="Crafted with Purpose" subtitle="Our Philosophy" alignment="center" />

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-[var(--color-espresso)]/60 md:text-lg">
            Launched in January 2026, Mr. Faludawala was built around a simple belief — that a great falooda is more than just a drink.
            It&apos;s a layered experience of texture, aroma, and taste. Every recipe is developed with care, using traditional methods
            and the finest ingredients we can source.
          </p>
        </div>

        <div className="mx-auto mb-16 max-w-4xl overflow-hidden rounded-2xl shadow-xl">
          <img src={prepImg} alt="Fresh preparation ingredients" className="w-full object-cover watermark-hide" loading="lazy" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              className="group rounded-xl border border-[var(--color-espresso)]/5 bg-[var(--color-ivory)]/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-saffron-gold)]/20 hover:shadow-lg md:p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-burgundy)]/10 text-[var(--color-burgundy)] transition-all duration-300 group-hover:bg-[var(--color-burgundy)] group-hover:text-white">
                {val.icon}
              </div>
              <h3 className="font-['Cormorant_Garamond'] text-lg font-bold text-[var(--color-espresso)]">
                {val.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-espresso)]/60">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
