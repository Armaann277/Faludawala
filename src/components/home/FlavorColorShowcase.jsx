import React from 'react';
import { motion } from 'framer-motion';
import { useScrollColorTheme } from '../../hooks/useScrollColorTheme';
import ScrollColorSection from '../shared/ScrollColorSection';
import SectionHeading from '../shared/SectionHeading';
import styles from './FlavorColorShowcase.module.css';

import classicImg from '../../assets/3.PNG';
import royalRoseImg from '../../assets/16.PNG';
import mangoImg from '../../assets/17.PNG';
import currantImg from '../../assets/14.PNG';
import dryFruitsImg from '../../assets/15.PNG';
import strawberryImg from '../../assets/8.PNG';

const SHOWCASE_FLAVORS = [
  {
    id: 'classic-falooda', name: 'The Classic Falooda',
    tagline: 'A Timeless Rose & Saffron Milkshake with Premium Nuts',
    description: 'The one that started it all. A rose-kissed, saffron-swirled milkshake that doesn\'t try to impress — it just is. Silky vermicelli, sweet basil seeds, crunchy mixed nuts, and a generous scoop of vanilla coming together in perfect harmony. Every sip carries the unmistakable aroma of hand-picked rose petals, slow-brewed to perfection. This is where our journey began, and it remains the soul of everything we do. Simple, honest, and quietly unforgettable.',
    image: classicImg, colorHex: '#E39CB3', isDark: false,
    ingredients: ['Rose', 'Saffron', 'Mixed Nuts']
  },
  {
    id: 'royal-rose-falooda', name: 'The Royal Rose Falooda',
    tagline: 'Pure Rose Bliss and Traditional Indulgence',
    description: 'Rose petals steeped into milk until it blushes a deep magenta. Thick cream, crushed pista, and that floral depth that hits you before the glass even touches your lips. Layers of sweet basil seeds float through chilled milk, while every spoonful delivers a whisper of cardamom. Rich enough to feel like an occasion, delicate enough to crave again the next day. This is indulgence, bottled — the kind you sip slowly and savour.',
    image: royalRoseImg, colorHex: '#8E2A48', isDark: true,
    ingredients: ['Rose Petals', 'Milk Cream', 'Pista']
  },
  {
    id: 'loaded-mango', name: 'The Loaded Mango Falooda',
    tagline: 'Pure Mango Bliss with Rich Dairy Toppings',
    description: 'Alphonso mango at its peak — golden, juicy, unapologetically bold. We don\'t blend just any mango; it has to be that first bite of summer, that drip-down-your-chin kind of sweet. Blended into a creamy shake, topped with a cloud of fresh cream, a scattering of crunchy dry fruits, and a drizzle of mango pulp that cascades through every layer. One taste and you\'re instantly transported to a sun-drenched orchard in Ratnagiri. Liquid sunshine, nothing less.',
    image: mangoImg, colorHex: '#F0932B', isDark: false,
    ingredients: ['Alphonso Mango', 'Cream', 'Dry Fruits']
  },
  {
    id: 'black-currant-blast', name: 'The Black Currant Blast Falooda',
    tagline: 'Exotic Berry Creaminess and Dynamic Visual Layers',
    description: 'The rebel of the menu. Tart black currant crashing into creamy milk — an unexpected pairing that somehow makes perfect sense. The striking violet layers create a visual spectacle as dramatic as the flavour itself: deep purples and violets swirling through white. Every sip has a little pop, a little surprise. Sweet, sharp, tangy, and impossible to ignore. This is for the ones who dare to be different.',
    image: currantImg, colorHex: '#5B2A6E', isDark: true,
    ingredients: ['Black Currant', 'Berry Syrup', 'Cream']
  },
  {
    id: 'dry-fruits-maharaja', name: 'The Dry Fruits Maharaja Falooda',
    tagline: 'Opulent Dry Fruits and Royal Garnish Traditions',
    description: 'A royal assembly of hand-chopped cashew, almond, and raisin — each one slow-roasted to bring out its deepest flavour, then suspended in saffron-infused milk. Every spoonful is a treasure hunt of textures: the silky vermicelli, the satisfying crunch of nuts, the creamy milk that binds it all together. Finished with a whisper of edible silver leaf for that true regal touch. Order this when you want to make a regular day feel like a celebration.',
    image: dryFruitsImg, colorHex: '#C9A227', isDark: false,
    ingredients: ['Cashew', 'Almond', 'Raisins']
  },
  {
    id: 'strawberry-special', name: 'The Strawberry Special Falooda',
    tagline: 'A Refreshing Strawberry Delicacy for Modern Palates',
    description: 'Strawberry and vanilla — some things just belong together. Fresh strawberry pulp folded into silky vanilla cream, studded with colourful sprinkles and crowned with a whole strawberry on top. It tastes like summer vacations, ice cream trucks, and those carefree afternoons you wished never ended. Pure, playful, and pretty enough that you\'ll want to click a picture first. No filter needed.',
    image: strawberryImg, colorHex: '#E4536B', isDark: true,
    ingredients: ['Strawberry', 'Vanilla', 'Sprinkles']
  }
];

const contentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

function FlavorMotif({ id }) {
  if (!id) return null
  const baseProps = { className: styles.motifSvg, viewBox: '0 0 400 400', fill: 'none' }

  switch (id) {
    case 'classic-falooda':
      return (
        <svg {...baseProps}>
          <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1.5" opacity="0.15" />
          <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="1" opacity="0.1" />
          <circle cx="200" cy="200" r="60" stroke="currentColor" strokeWidth="0.8" opacity="0.08" />
          <line x1="200" y1="80" x2="200" y2="320" stroke="currentColor" strokeWidth="0.8" opacity="0.08" />
          <line x1="80" y1="200" x2="320" y2="200" stroke="currentColor" strokeWidth="0.8" opacity="0.08" />
        </svg>
      )
    case 'royal-rose-falooda':
      return (
        <svg {...baseProps}>
          <g stroke="currentColor">
            <path d="M200 80 C140 80 90 130 90 200 C90 270 140 320 200 320 C260 320 310 270 310 200 C310 130 260 80 200 80Z" strokeWidth="1.5" opacity="0.13" />
            <path d="M200 110 C155 110 120 150 120 200 C120 250 155 290 200 290 C245 290 280 250 280 200 C280 150 245 110 200 110Z" strokeWidth="1.2" opacity="0.1" />
            <path d="M200 140 C168 140 145 168 145 200 C145 232 168 260 200 260 C232 260 255 232 255 200 C255 168 232 140 200 140Z" strokeWidth="1" opacity="0.08" />
            <path d="M200 170 C183 170 170 183 170 200 C170 217 183 230 200 230 C217 230 230 217 230 200 C230 183 217 170 200 170Z" strokeWidth="0.8" opacity="0.06" />
            <circle cx="200" cy="200" r="12" strokeWidth="0.6" opacity="0.05" />
          </g>
        </svg>
      )
    case 'loaded-mango':
      return (
        <svg {...baseProps}>
          <g stroke="currentColor">
            <path d="M200 30 C255 30 310 80 320 170 C330 260 280 340 200 350 C120 340 70 260 80 170 C90 80 145 30 200 30Z" strokeWidth="1.5" opacity="0.12" />
            <path d="M200 30 C210 65 205 105 200 130" strokeWidth="1" opacity="0.08" />
            <path d="M200 30 Q220 10 235 18 Q225 35 200 30" strokeWidth="1" opacity="0.1" />
            <path d="M200 100 C235 100 260 150 260 200 C260 250 235 290 200 290 C165 290 140 250 140 200 C140 150 165 100 200 100Z" strokeWidth="0.8" opacity="0.08" />
            <path d="M70 50 Q78 42 82 52 Q78 60 70 50Z" strokeWidth="0.6" opacity="0.06" />
            <path d="M330 45 Q338 37 342 47 Q338 55 330 45Z" strokeWidth="0.6" opacity="0.06" />
            <path d="M65 330 Q73 322 77 332 Q73 340 65 330Z" strokeWidth="0.6" opacity="0.06" />
          </g>
        </svg>
      )
    case 'black-currant-blast':
      return (
        <svg {...baseProps}>
          <g stroke="currentColor">
            <circle cx="165" cy="185" r="48" strokeWidth="1.3" opacity="0.13" />
            <circle cx="240" cy="175" r="45" strokeWidth="1.3" opacity="0.12" />
            <circle cx="205" cy="240" r="50" strokeWidth="1.3" opacity="0.14" />
            <circle cx="160" cy="245" r="36" strokeWidth="0.8" opacity="0.08" />
            <circle cx="245" cy="240" r="34" strokeWidth="0.8" opacity="0.08" />
            <path d="M205 190 Q215 145 200 115" strokeWidth="1" opacity="0.08" />
            <path d="M200 115 Q188 102 193 95" strokeWidth="0.8" opacity="0.06" />
            <path d="M200 115 Q212 102 207 95" strokeWidth="0.8" opacity="0.06" />
            {[50, 130, 230, 310].map((a, i) => (
              <circle key={i} cx={200 + 145 * Math.cos(a * Math.PI / 180)} cy={200 + 130 * Math.sin(a * Math.PI / 180)} r="16" strokeWidth="0.6" opacity="0.06" />
            ))}
          </g>
        </svg>
      )
    case 'dry-fruits-maharaja':
      return (
        <svg {...baseProps}>
          <polygon points="200,60 340,200 200,340 60,200" stroke="currentColor" strokeWidth="1.2" opacity="0.1" />
          <polygon points="200,110 290,200 200,290 110,200" stroke="currentColor" strokeWidth="1" opacity="0.08" />
          <polygon points="200,150 250,200 200,250 150,200" stroke="currentColor" strokeWidth="0.8" opacity="0.06" />
          <circle cx="200" cy="200" r="10" stroke="currentColor" strokeWidth="0.6" opacity="0.05" />
        </svg>
      )
    case 'strawberry-special':
      return (
        <svg {...baseProps}>
          <g stroke="currentColor">
            <path d="M200 50 C255 50 295 110 295 195 C295 270 250 335 200 345 C150 335 105 270 105 195 C105 110 145 50 200 50Z" strokeWidth="1.5" opacity="0.13" />
            <path d="M160 58 Q170 32 182 48 Q190 38 200 50 Q210 38 218 48 Q230 32 240 58" strokeWidth="1" opacity="0.1" />
            <circle cx="150" cy="115" r="4" strokeWidth="0.6" opacity="0.08" />
            <circle cx="225" cy="105" r="3.5" strokeWidth="0.6" opacity="0.08" />
            <circle cx="175" cy="155" r="4.5" strokeWidth="0.6" opacity="0.08" />
            <circle cx="240" cy="155" r="3.5" strokeWidth="0.6" opacity="0.08" />
            <circle cx="135" cy="190" r="3" strokeWidth="0.6" opacity="0.08" />
            <circle cx="205" cy="190" r="4" strokeWidth="0.6" opacity="0.08" />
            <circle cx="265" cy="195" r="3.5" strokeWidth="0.6" opacity="0.08" />
            <circle cx="160" cy="225" r="4.5" strokeWidth="0.6" opacity="0.08" />
            <circle cx="235" cy="235" r="3.5" strokeWidth="0.6" opacity="0.08" />
            <circle cx="190" cy="265" r="4" strokeWidth="0.6" opacity="0.08" />
            <circle cx="230" cy="285" r="3" strokeWidth="0.6" opacity="0.08" />
            <circle cx="170" cy="295" r="4" strokeWidth="0.6" opacity="0.08" />
            <path d="M55 45 Q63 37 67 47 Q63 55 55 45Z" strokeWidth="0.6" opacity="0.06" />
            <path d="M345 55 Q353 47 357 57 Q353 65 345 55Z" strokeWidth="0.6" opacity="0.06" />
            <path d="M55 345 Q63 337 67 347 Q63 355 55 345Z" strokeWidth="0.6" opacity="0.06" />
          </g>
        </svg>
      )
    default:
      return null
  }
}

export default function FlavorColorShowcase() {
  const { activeColor, isDarkText, activeId } = useScrollColorTheme('[data-flavor-color]', '#FBF4E8');

  return (
    <div className={styles.showcaseOuterContainer}>
      <motion.div
        className={styles.stickyBg}
        animate={{ backgroundColor: activeColor }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
      <div className={styles.patternOverlay} />
      <div className={styles.motifLayer} style={{ color: isDarkText ? 'rgba(255,255,255,0.6)' : 'rgba(43,27,20,0.5)' }}>
        <FlavorMotif id={activeId} />
      </div>

      <div className={styles.introHeader}>
        <SectionHeading
          title="Signature Flavor Journey"
          subtitle="Our Signature Flavors"
          alignment="center"
          dark={isDarkText}
        />
        <p className={`${styles.introText} ${isDarkText ? styles.lightText : ''}`}>
          Scroll down to experience our menu color spectrum. Each recipe is crafted with premium ingredients and curated visual layers.
        </p>
      </div>

      {SHOWCASE_FLAVORS.map((flavor, index) => (
        <ScrollColorSection
          key={flavor.id}
          colorHex={flavor.colorHex}
          isDark={flavor.isDark}
          flavorId={flavor.id}
          className={styles.flavorSection}
        >
          <div className={`container ${styles.flavorContainer}`}>
            <motion.div
              className={`${styles.imageSide} ${index % 2 === 1 ? styles.reverseImage : ''}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.imageCard}>
                <div className={styles.cornerTL} />
                <div className={styles.cornerTR} />
                <div className={styles.cornerBL} />
                <div className={styles.cornerBR} />
                <img
                  src={flavor.image}
                  alt={flavor.name}
                  className={`${flavor.id === 'royal-rose-falooda' ? styles.heroWorthyImage : styles.flavorImage} watermark-hide`}
                />
                <div className={styles.ingredientPills}>
                  {flavor.ingredients.map((item, i) => (
                    <span key={i} className={`${styles.pill} ${flavor.isDark ? styles.pillLight : styles.pillDark}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.contentSide}
              variants={contentVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <span className={styles.flavorNumber}>0{index + 1}</span>
              <motion.span variants={childVariants} className={`${styles.indexLabel} ${flavor.isDark ? styles.goldText : ''}`}>
                Flavor 0{index + 1}
              </motion.span>
              <motion.h2 variants={childVariants} className={`${styles.flavorTitle} ${flavor.isDark ? styles.whiteText : styles.darkText}`}>
                {flavor.name}
              </motion.h2>
              <motion.div variants={childVariants} className={`${styles.accentLine} ${flavor.isDark ? styles.goldLine : ''}`} />
              <motion.p variants={childVariants} className={`${styles.tagline} ${flavor.isDark ? styles.lightText : styles.espressoText}`}>
                {flavor.tagline}
              </motion.p>
              <motion.p variants={childVariants} className={`${styles.description} ${flavor.isDark ? styles.lightText : styles.espressoText}`}>
                {flavor.description}
              </motion.p>
              <motion.div variants={childVariants} className={styles.ingredientRow}>
                {flavor.ingredients.map((item, i) => (
                  <span key={i} className={`${styles.inlinePill} ${flavor.isDark ? styles.inlinePillLight : styles.inlinePillDark}`}>
                    {item}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </ScrollColorSection>
      ))}
    </div>
  );
}
