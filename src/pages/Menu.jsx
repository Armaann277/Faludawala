import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SearchIcon } from '../components/shared/Icons'
import { menuCategories } from '../data/menuData'
import FlavorCard from '../components/menu/FlavorCard'
import IceCreamScoopBanner from '../components/menu/IceCreamScoopBanner'
import FlavorModal from '../components/shared/FlavorModal'

export default function Menu() {
  const [activeCat, setActiveCat] = useState(menuCategories[0].id)
  const [search, setSearch] = useState('')
  const [modalItem, setModalItem] = useState(null)

  const allItems = menuCategories.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, categoryId: cat.id, categoryName: cat.name }))
  )

  const filtered = search.trim()
    ? allItems.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase())
      )
    : null

  const handleTabClick = (id) => {
    setActiveCat(id)
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <div className="pt-20">
      <header className="border-b border-[var(--color-espresso)]/5 bg-white py-14 md:py-18">
        <div className="container text-center">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-saffron-gold)]">
            100% Pure Veg
          </span>
          <h1 className="font-['Cormorant_Garamond'] text-4xl font-bold text-[var(--color-burgundy)] md:text-5xl">
            Our Menu
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--color-espresso)]/50">
            Royal faloodas, fresh fruit specialties & premium ice cream — each crafted to order.
          </p>

          <div className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-xl border border-[var(--color-espresso)]/10 bg-[var(--color-ivory)]/50 px-4 transition-all duration-300 focus-within:border-[var(--color-saffron-gold)] focus-within:ring-2 focus-within:ring-[var(--color-saffron-gold)]/10">
            <SearchIcon size={16} className="shrink-0 text-[var(--color-espresso)]/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search flavors..."
              className="w-full bg-transparent py-3 text-sm text-[var(--color-espresso)] placeholder:text-[var(--color-espresso)]/30 focus:outline-none"
            />
          </div>
        </div>
      </header>

      <div className="sticky top-20 z-20 border-b border-[var(--color-espresso)]/5 bg-white/90 backdrop-blur-xl">
        <div className="container">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleTabClick(cat.id)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  activeCat === cat.id
                    ? 'bg-[var(--color-burgundy)] text-white shadow-md'
                    : 'text-[var(--color-espresso)]/50 hover:bg-[var(--color-espresso)]/5 hover:text-[var(--color-espresso)]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered ? (
        <div className="py-12">
          <div className="container">
            <p className="mb-5 text-sm text-[var(--color-espresso)]/30">
              {filtered.length} result{filtered.length !== 1 && 's'} for &ldquo;{search}&rdquo;
            </p>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                  <FlavorCard key={item.id} item={item} onClick={setModalItem} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-[var(--color-espresso)]/30">No flavors found.</p>
                <button onClick={() => setSearch('')} className="mt-2 text-sm font-medium text-[var(--color-burgundy)] underline underline-offset-2">
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div>
          {menuCategories.map((category, ci) => (
            <section key={category.id} id={category.id} className="scroll-mt-28 py-14 md:py-18">
              <div className="container">
                <div className="mb-8 flex items-center gap-4">
                  <div
                    className="h-8 w-1 rounded-full"
                    style={{ backgroundColor: category.items[0]?.colorHex || '#C9A227' }}
                  />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-espresso)]/30">
                      Chapter {String(ci + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[var(--color-espresso)] md:text-3xl">
                      {category.name}
                    </h2>
                  </div>
                </div>

                <p className="-mt-4 mb-8 ml-5 text-sm text-[var(--color-espresso)]/40">
                  {category.tagline}
                </p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => (
                    <FlavorCard key={item.id} item={item} onClick={setModalItem} />
                  ))}
                </div>

                {category.id === 'ice-cream-scoops' && (
                  <div className="mt-8">
                    <IceCreamScoopBanner />
                  </div>
                )}
              </div>

              {ci < menuCategories.length - 1 && (
                <div className="mx-auto mt-14 h-px max-w-[300px] bg-[var(--color-espresso)]/5 md:mt-18" />
              )}
            </section>
          ))}
        </div>
      )}
      <FlavorModal item={modalItem} isOpen={!!modalItem} onClose={() => setModalItem(null)} />
    </div>
  )
}
