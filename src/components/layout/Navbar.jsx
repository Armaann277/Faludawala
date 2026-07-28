import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, MessageCircle } from 'lucide-react'
import gsap from 'gsap'
import brandLogo from '../../assets/brand-logo.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(navRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  useEffect(() => {
    if (!menuRef.current) return
    if (isOpen) {
      gsap.fromTo(menuRef.current, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' })
    }
  }, [isOpen])

  const linkClass = (path) =>
    `relative text-[var(--color-espresso)]/80 font-medium transition-colors duration-300 hover:text-[var(--color-rose-pink)] ${
      location.pathname === path ? 'text-[var(--color-burgundy)] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-[var(--color-saffron-gold)]' : ''
    }`

  const mobileLinkClass = (path) =>
    `block px-6 py-3 text-lg font-medium transition-colors duration-200 ${
      location.pathname === path ? 'text-[var(--color-burgundy)] bg-[var(--color-burgundy)]/5' : 'text-[var(--color-espresso)]/80 hover:text-[var(--color-rose-pink)]'
    }`

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isScrolled
          ? 'bg-[var(--color-ivory)]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(43,27,20,0.08)]'
          : 'bg-[var(--color-ivory)]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-[1300px] items-center justify-between px-6 py-4 lg:px-6">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <img src={brandLogo} alt="Mr. Faludawala" className="h-9 w-auto" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/menu" className={linkClass('/menu')}>Menu</Link>
          <Link to="/about" className={linkClass('/about')}>About</Link>
          <Link to="/gallery" className={linkClass('/gallery')}>Gallery</Link>
          <Link to="/contact" className={linkClass('/contact')}>Contact</Link>
        </div>

        <a
          href="https://wa.me/919987739992"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[var(--color-burgundy)] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--color-rose-pink)] hover:shadow-lg md:flex"
        >
          <MessageCircle size={18} />
          <span>Order on WhatsApp</span>
        </a>

        <button className="z-60 relative flex min-h-[44px] min-w-[44px] items-center justify-center md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={26} className="text-[var(--color-espresso)]" /> : <Menu size={26} className="text-[var(--color-espresso)]" />}
        </button>
      </div>

      {isOpen && (
        <div ref={menuRef} className="absolute top-full left-0 right-0 border-t border-[var(--color-espresso)]/10 bg-[var(--color-ivory)] shadow-lg md:hidden">
          <div className="flex flex-col py-4">
            <Link to="/" className={mobileLinkClass('/')}>Home</Link>
            <Link to="/menu" className={mobileLinkClass('/menu')}>Menu</Link>
            <Link to="/about" className={mobileLinkClass('/about')}>About</Link>
            <Link to="/gallery" className={mobileLinkClass('/gallery')}>Gallery</Link>
            <Link to="/contact" className={mobileLinkClass('/contact')}>Contact</Link>
            <div className="mt-4 px-6">
              <a
                href="https://wa.me/919987739992"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-burgundy)] px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-[var(--color-rose-pink)]"
              >
                <MessageCircle size={20} />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
