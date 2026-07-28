import React from 'react'

export const CrownIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 38L4 14L16 22L24 8L32 22L44 14L42 38H6Z" fill="currentColor" opacity="0.9" />
    <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.7" />
    <circle cx="24" cy="8" r="3" fill="currentColor" opacity="0.9" />
    <circle cx="32" cy="16" r="3" fill="currentColor" opacity="0.7" />
    <path d="M10 38V42H38V38" fill="currentColor" opacity="0.5" />
  </svg>
)

export const WhatsAppIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="4" y="4" width="40" height="40" rx="20" fill="currentColor" opacity="0.9" />
    <path d="M18 15C17 15 16 16 15 17C14 18 14 19 15 21C16 23 18 25 21 28C24 31 27 32 29 32C31 32 32 31 33 30C34 29 34 28 33 27L30 24C29 23 28 23 27 24L25 26C24 27 23 27 22 25C21 23 20 22 19 21C18 20 18 19 19 18L21 16C22 15 22 14 21 13L18 15Z" fill="white" />
  </svg>
)

export const LeafIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M16 4C16 4 8 10 6 18C4 26 16 30 16 30C16 30 28 26 26 18C24 10 16 4 16 4Z" fill="currentColor" opacity="0.25" />
    <path d="M16 4C16 4 12 10 11 15C10 20 16 28 16 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M16 4C16 4 20 10 21 15C22 20 16 28 16 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M16 6V26" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
  </svg>
)

export const ArrowRightIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 16H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18 8L26 16L18 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const SparkleIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 2L20 14L32 16L20 18L18 30L16 18L4 16L16 14Z" fill="currentColor" opacity="0.8" />
    <circle cx="18" cy="16" r="2" fill="white" opacity="0.5" />
  </svg>
)

export const HeartIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 30C18 30 6 22 6 13C6 8 10 4 15 4C17 4 19 5 20 6C21 7 22 8 23 9C24 8 25 7 26 6C27 5 29 4 31 4C34 4 36 7 36 11C36 14 34 17 30 20C26 23 20 27 18 30Z" fill="currentColor" opacity="0.85" />
    <path d="M18 28C18 28 8 21 8 14C8 10 11 7 15 7C17 7 19 8 20 10C21 8 23 7 25 7C28 7 30 10 30 13C30 17 27 21 23 24C21 26 19 27 18 28Z" fill="white" opacity="0.3" />
  </svg>
)

export const SearchIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="2" opacity="0.7" />
    <path d="M22 22L32 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
  </svg>
)

export const MenuIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 10H30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <path d="M6 18H30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <path d="M6 26H30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
  </svg>
)

export const CloseIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 8L28 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <path d="M28 8L8 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1" opacity="0.15" fill="none" />
  </svg>
)

export const ChefHatIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <ellipse cx="20" cy="24" rx="14" ry="4" fill="currentColor" opacity="0.3" />
    <path d="M12 24V26C12 28 16 30 20 30C24 30 28 28 28 26V24" fill="currentColor" opacity="0.5" />
    <path d="M12 22C12 14 14 8 20 8C26 8 28 14 28 22" fill="currentColor" opacity="0.25" />
    <path d="M20 8C26 8 28 14 28 22" stroke="currentColor" strokeWidth="1.5" opacity="0.6" fill="none" />
    <path d="M20 8C14 8 12 14 12 22" stroke="currentColor" strokeWidth="1.5" opacity="0.4" fill="none" />
  </svg>
)

export const BadgeIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M20 2L24 14L36 18L24 22L20 34L16 22L4 18L16 14Z" fill="currentColor" opacity="0.2" />
    <path d="M20 2L24 14L36 18L24 22L20 34L16 22L4 18L16 14Z" stroke="currentColor" strokeWidth="1" opacity="0.5" fill="none" />
    <path d="M20 8L22 15L29 17L22 19L20 26L18 19L11 17L18 15Z" fill="currentColor" opacity="0.5" />
  </svg>
)

export const GrainIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 4C14 4 10 8 10 14C10 20 14 26 18 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <path d="M18 4C22 4 26 8 26 14C26 20 22 26 18 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M14 12H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    <path d="M12 18H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    <circle cx="18" cy="14" r="6" fill="currentColor" opacity="0.15" />
  </svg>
)

export const QuoteIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M16 12H10C8 12 6 14 6 16V22C6 24 8 26 10 26H14V20H10V16H16V12Z" fill="currentColor" opacity="0.3" />
    <path d="M30 12H24C22 12 20 14 20 16V22C20 24 22 26 24 26H28V20H24V16H30V12Z" fill="currentColor" opacity="0.15" />
    <path d="M16 12H10C8 12 6 14 6 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M30 12H24C22 12 20 14 20 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
  </svg>
)

export const StarIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M16 2L20 12L30 14L22 22L24 32L16 26L8 32L10 22L2 14L12 12Z" fill="currentColor" />
  </svg>
)

export const MapPinIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 2C12 2 6 7 6 14C6 22 16 34 18 34C20 34 30 22 30 14C30 7 24 2 18 2Z" fill="currentColor" opacity="0.2" />
    <path d="M18 2C12 2 6 7 6 14C6 22 16 34 18 34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <circle cx="18" cy="14" r="5" fill="currentColor" opacity="0.5" />
  </svg>
)

export const ClockIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path d="M18 10V18L24 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    <circle cx="18" cy="18" r="2" fill="currentColor" opacity="0.4" />
  </svg>
)

export const ZoomIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
    <path d="M23 23L32 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    <path d="M12 16H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    <path d="M16 12V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
  </svg>
)

export const ExternalIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 4H24V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    <path d="M24 4L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <path d="M20 16V22C20 23 19 24 18 24H6C5 24 4 23 4 22V10C4 9 5 8 6 8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
)

export const ChevronUpIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 18L14 10L20 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1" opacity="0.15" fill="none" />
  </svg>
)

export const InstagramIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="4" y="4" width="32" height="32" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.6" fill="none" />
    <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.5" fill="none" />
    <circle cx="20" cy="20" r="4" fill="currentColor" opacity="0.4" />
    <circle cx="28" cy="12" r="2" fill="currentColor" opacity="0.6" />
  </svg>
)

export const YoutubeIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="4" y="8" width="32" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" opacity="0.5" fill="none" />
    <path d="M24 20L16 15V25L24 20Z" fill="currentColor" opacity="0.7" />
  </svg>
)

export const MessageIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 4H30C32 4 34 6 34 8V22C34 24 32 26 30 26H12L6 32V4Z" fill="currentColor" opacity="0.2" />
    <path d="M6 4H30C32 4 34 6 34 8V22C34 24 32 26 30 26H12L6 32V4Z" stroke="currentColor" strokeWidth="1.5" opacity="0.6" fill="none" />
    <path d="M12 12H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    <path d="M12 18H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
  </svg>
)

export const AwardIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="18" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.5" fill="none" />
    <path d="M14 18L12 32L18 26L24 32L22 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" fill="none" />
    <circle cx="18" cy="12" r="3" fill="currentColor" opacity="0.4" />
  </svg>
)

export const CheckIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.5" opacity="0.3" fill="none" />
    <path d="M8 14L12 18L20 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
  </svg>
)

export const ChevronLeftIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18 8L10 14L18 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1" opacity="0.15" fill="none" />
  </svg>
)

export const ChevronRightIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M10 8L18 14L10 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1" opacity="0.15" fill="none" />
  </svg>
)
