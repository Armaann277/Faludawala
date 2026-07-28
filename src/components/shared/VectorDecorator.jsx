import React from 'react'

const RoyalFrame = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 10 L110 40 L140 30 L120 60 L150 80 L120 90 L130 120 L100 100 L70 120 L80 90 L50 80 L80 60 L60 30 L90 40 Z" fill="currentColor" opacity="0.15" />
    <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" opacity="0.2" fill="none" />
    <circle cx="100" cy="100" r="45" stroke="currentColor" strokeWidth="0.5" opacity="0.15" fill="none" strokeDasharray="4 4" />
  </svg>
)

const CornerFlourish = ({ className = '', corner = 'tl' }) => {
  const rotations = { tl: '0', tr: '90', br: '180', bl: '270' }
  return (
    <svg className={className} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: `rotate(${rotations[corner]}deg)` }}>
      <path d="M2 58 L2 20 Q2 2 20 2 L58 2" stroke="currentColor" strokeWidth="1.5" opacity="0.3" fill="none" />
      <circle cx="10" cy="10" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="10" cy="10" r="5" stroke="currentColor" strokeWidth="0.5" opacity="0.3" fill="none" />
    </svg>
  )
}

const DiamondPattern = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <pattern id="diamonds" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M10 0 L20 10 L10 20 L0 10 Z" stroke="currentColor" strokeWidth="0.5" opacity="0.1" fill="none" />
    </pattern>
    <rect width="100" height="100" fill="url(#diamonds)" />
  </svg>
)

const SaffronSwirl = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 5 C80 5 95 20 95 40 C95 60 80 75 60 75 C40 75 25 60 25 40 C25 20 40 5 60 5Z" stroke="currentColor" strokeWidth="1" opacity="0.2" fill="none" />
    <path d="M60 25 C70 25 78 33 78 43 C78 53 70 61 60 61 C50 61 42 53 42 43 C42 33 50 25 60 25Z" stroke="currentColor" strokeWidth="0.8" opacity="0.15" fill="none" />
    <circle cx="60" cy="43" r="5" fill="currentColor" opacity="0.2" />
  </svg>
)

const VectorOverlay = ({ variant = 'royal-frame', className = '', color = 'currentColor' }) => {
  const variants = {
    'royal-frame': <RoyalFrame />,
    'corner-flourish': <CornerFlourish />,
    'diamond-pattern': <DiamondPattern />,
    'saffron-swirl': <SaffronSwirl />,
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={{ color }}>
      {variants[variant] || variants['royal-frame']}
    </div>
  )
}

const ImageWithVectors = ({ src, alt, className = '', overlayVariant = 'royal-frame', overlayColor = '#C9A227', cornerPositions = ['tl', 'br'] }) => (
  <div className={`relative overflow-hidden ${className}`}>
    <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    <VectorOverlay variant={overlayVariant} className="z-1" color={overlayColor} />
    {cornerPositions.map((corner) => (
      <CornerFlourish key={corner} corner={corner} className={`absolute z-2 h-16 w-16 ${corner.includes('t') ? 'top-2' : 'bottom-2'} ${corner.includes('l') ? 'left-2' : 'right-2'}`} color={overlayColor} />
    ))}
  </div>
)

export { VectorOverlay, ImageWithVectors, RoyalFrame, CornerFlourish, DiamondPattern, SaffronSwirl }
export default VectorOverlay
