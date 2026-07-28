import React from 'react'

export default function FlavorCard({ item, onClick }) {
  return (
    <div
      className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
      style={{ '--accent': item.colorHex }}
      onClick={() => onClick?.(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick?.(item) }}
    >
      <div className="relative h-52 overflow-hidden md:h-60">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 watermark-hide"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div
          className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full shadow-sm"
          style={{ backgroundColor: item.colorHex }}
        />
      </div>

      <div className="p-5">
        <h3 className="font-['Cormorant_Garamond'] text-xl font-bold text-[var(--color-espresso)] transition-colors duration-300 group-hover:text-[var(--color-burgundy)]">
          {item.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--color-espresso)]/50">
          {item.description}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <div className="h-px flex-1 bg-[var(--color-espresso)]/5" />
          <span className="text-[10px] font-medium uppercase tracking-widest text-[var(--color-espresso)]/20">Tap to explore</span>
          <div className="h-px flex-1 bg-[var(--color-espresso)]/5" />
        </div>
      </div>
    </div>
  )
}
