import React, { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, ArrowRight, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import heroBg from '../../assets/16.PNG'
import heroSecondary from '../../assets/2.PNG'

gsap.registerPlugin(ScrollTrigger)

const FloatingOrb = ({ className, delay = 0, size = 60 }) => (
  <div
    className={`absolute rounded-full blur-3xl ${className}`}
    style={{
      width: size,
      height: size,
      animation: `float ${4 + delay}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }}
  />
)

export default function Hero() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)
  const parallaxRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    tl.fromTo('.hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo('.hero-title', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
      .fromTo('.hero-sub', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.5')
      .fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15 }, '-=0.3')
      .fromTo('.hero-image-main', { opacity: 0, scale: 0.92, rotateY: -5 }, { opacity: 1, scale: 1, rotateY: 0, duration: 1.2 }, '-=0.8')
      .fromTo('.hero-badge-card', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6 }, '-=0.4')

    return () => tl.kill()
  }, [])

  useEffect(() => {
    if (!parallaxRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        y: () => window.innerHeight * 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen pt-20 md:pt-20" style={{ zIndex: 1 }}>
      <div ref={parallaxRef} className="absolute inset-0 -top-12 z-0">
        <img src={heroBg} alt="" className="h-full w-full object-cover opacity-20 md:opacity-30 watermark-hide" />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-ivory)] via-[var(--color-ivory)]/85 to-[var(--color-ivory)]" />
      </div>

      <FloatingOrb className="-top-20 -left-20 bg-[var(--color-saffron-gold)]/10" delay={0} size={200} />
      <FloatingOrb className="-bottom-20 -right-20 bg-[var(--color-rose-pink)]/10" delay={2} size={180} />
      <FloatingOrb className="top-1/3 right-1/4 bg-[var(--color-burgundy)]/5" delay={1} size={120} />

      <div className="container relative z-10 flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-10 py-8 lg:flex-row lg:gap-16">
        <div ref={contentRef} className="flex-1 text-center lg:text-left">
          <span className="hero-badge mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-saffron-gold)]/30 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-saffron-gold)] shadow-sm backdrop-blur-md">
            <Sparkles size={14} />
            Pure Veg Premium Dessert
          </span>

          <h1 className="hero-title font-['Cormorant_Garamond'] text-4xl leading-tight font-bold md:text-5xl lg:text-7xl">
            <span className="text-[var(--color-burgundy)]">Royal Falooda,</span>
            <br />
            <span className="gold-gradient">Freshly Reimagined.</span>
          </h1>

          <p className="hero-sub mx-auto mt-5 max-w-lg text-base leading-relaxed text-[var(--color-espresso)]/70 md:text-lg lg:mx-0">
            15 signature faloodas. 100% pure veg. Handcrafted with saffron, rose, and premium nuts — freshly launched in 2026.
          </p>

          <div className="hero-cta mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="https://wa.me/919987739992"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--color-burgundy)] px-7 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[var(--color-rose-pink)] hover:shadow-xl hover:shadow-[var(--color-burgundy)]/25 sm:w-auto"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-700 group-hover:translate-x-full" />
              <MessageCircle size={20} />
              <span>Order on WhatsApp</span>
            </a>
            <Link
              to="/menu"
              className="group flex w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--color-burgundy)] px-7 py-3.5 font-semibold text-[var(--color-burgundy)] transition-all duration-300 hover:bg-[var(--color-burgundy)] hover:text-white sm:w-auto"
            >
              <span>View Full Menu</span>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="hero-cta mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--color-espresso)]/50 lg:justify-start">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> 100% Pure Veg
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-saffron-gold)]" /> Handcrafted Daily
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-rose-pink)]" /> Est. Jan 2026
            </span>
          </div>
        </div>

        <div className="relative flex-1 max-h-[350px] lg:max-h-none">
          <div className="hero-image-main relative">
            <div className="animate-pulse-glow absolute -inset-4 rounded-3xl" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img src={heroBg} alt="Royal Rose Falooda" className="h-full w-full object-cover hero-watermark-hide" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-espresso)]/20 to-transparent" />
            </div>
          </div>

          <div className="hero-badge-card absolute -bottom-3 -left-3 rounded-xl border border-[var(--color-saffron-gold)]/20 bg-white/95 p-3 shadow-xl backdrop-blur-md md:-bottom-6 md:-left-6 md:p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-saffron-gold)]/30">
                <span className="text-xs font-bold tracking-wider text-[var(--color-saffron-gold)]">MF</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-espresso)]">Mr. Faludawala</p>
                <p className="text-[10px] text-[var(--color-espresso)]/50">Premium Desserts</p>
              </div>
            </div>
          </div>

          <div className="hero-badge-card absolute -top-3 -right-3 animate-float-delayed rounded-xl bg-white/90 p-3 shadow-xl backdrop-blur-md md:-top-5 md:-right-5">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-green-500" />
              <span className="whitespace-nowrap text-xs font-semibold text-[var(--color-espresso)]">15 Signature Flavors</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
