import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CloseIcon, WhatsAppIcon, LeafIcon } from './Icons'

export default function FlavorModal({ item, isOpen, onClose }) {
  if (!item) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[var(--color-espresso)] backdrop-blur-sm transition-all duration-200 hover:bg-white"
              aria-label="Close"
            >
              <CloseIcon size={18} />
            </button>

            <div className="relative h-56 shrink-0 md:h-72">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover watermark-hide"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div
                className="absolute top-4 right-4 h-3 w-3 rounded-full shadow-md"
                style={{ backgroundColor: item.colorHex }}
              />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-green-700 shadow-sm backdrop-blur-sm">
                  <LeafIcon size={12} />
                  Pure Veg
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6 md:p-8">
              <div>
                <h2 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[var(--color-espresso)] md:text-3xl">
                  {item.name}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-espresso)]/50">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="h-10 w-10 shrink-0 rounded-full"
                  style={{ backgroundColor: item.colorHex }}
                />
                <div>
                  <p className="text-xs font-medium text-[var(--color-espresso)]/30 uppercase tracking-wider">Flavor Profile</p>
                  <p className="text-sm font-medium text-[var(--color-espresso)]">Signature Recipe</p>
                </div>
              </div>

              <a
                href="https://wa.me/919987739992"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-semibold text-white transition-all duration-300 hover:bg-[#1da851] hover:shadow-lg"
              >
                <WhatsAppIcon size={20} />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
