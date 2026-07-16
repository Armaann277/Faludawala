import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollColorTheme } from '../../hooks/useScrollColorTheme';
import ScrollColorSection from '../shared/ScrollColorSection';
import SectionHeading from '../shared/SectionHeading';
import styles from './FlavorColorShowcase.module.css';

// Import images for curated showcase
import classicImg from '../../assets/3.PNG';
import royalRoseImg from '../../assets/16.PNG';
import mangoImg from '../../assets/17.PNG';
import currantImg from '../../assets/14.PNG';
import dryFruitsImg from '../../assets/15.PNG';
import strawberryImg from '../../assets/8.PNG';

const SHOWCASE_FLAVORS = [
  {
    id: 'classic-falooda',
    name: 'The Classic Falooda',
    tagline: 'A Timeless Rose & Saffron Milkshake with Premium Nuts',
    image: classicImg,
    colorHex: '#E39CB3',
    isDark: false
  },
  {
    id: 'royal-rose-falooda',
    name: 'The Royal Rose Falooda',
    tagline: 'Pure Rose Bliss and Traditional Indulgence',
    image: royalRoseImg,
    colorHex: '#8E2A48',
    isDark: true
  },
  {
    id: 'loaded-mango',
    name: 'The Loaded Mango Falooda',
    tagline: 'Pure Mango Bliss with Rich Dairy Toppings',
    image: mangoImg,
    colorHex: '#F0932B',
    isDark: false
  },
  {
    id: 'black-currant-blast',
    name: 'The Black Currant Blast Falooda',
    tagline: 'Exotic Berry Creaminess and Dynamic Visual Layers',
    image: currantImg,
    colorHex: '#5B2A6E',
    isDark: true
  },
  {
    id: 'dry-fruits-maharaja',
    name: 'The Dry Fruits Maharaja Falooda',
    tagline: 'Opulent Dry Fruits and Royal Garnish Traditions',
    image: dryFruitsImg,
    colorHex: '#C9A227',
    isDark: false
  },
  {
    id: 'strawberry-special',
    name: 'The Strawberry Special Falooda',
    tagline: 'A Refreshing Strawberry Delicacy for Modern Palates',
    image: strawberryImg,
    colorHex: '#E4536B',
    isDark: true
  }
];

export default function FlavorColorShowcase() {
  // Use scroll observer hook to get active color and text status
  const { activeColor, isDarkText } = useScrollColorTheme('[data-flavor-color]', '#FBF4E8');

  return (
    <div className={styles.showcaseOuterContainer}>
      {/* Sticky background layer */}
      <motion.div 
        className={styles.stickyBg}
        animate={{ backgroundColor: activeColor }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />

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

      {/* Flavor Sections */}
      {SHOWCASE_FLAVORS.map((flavor, index) => (
        <ScrollColorSection
          key={flavor.id}
          colorHex={flavor.colorHex}
          isDark={flavor.isDark}
          className={styles.flavorSection}
        >
          <div className={`container ${styles.flavorContainer}`}>
            {/* Image side - slides from left or right depending on index */}
            <motion.div 
              className={`${styles.imageSide} ${index % 2 === 1 ? styles.reverseImage : ''}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.imageCard}>
                <img src={flavor.image} alt={flavor.name} className={flavor.id === 'royal-rose-falooda' ? styles.heroWorthyImage : styles.flavorImage} />
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div 
              className={styles.contentSide}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className={`${styles.indexLabel} ${flavor.isDark ? styles.goldText : ''}`}>
                Flavor 0{index + 1}
              </span>
              <h2 className={`${styles.flavorTitle} ${flavor.isDark ? styles.whiteText : styles.darkText}`}>
                {flavor.name}
              </h2>
              <div className={`${styles.accentLine} ${flavor.isDark ? styles.goldLine : ''}`}></div>
              <p className={`${styles.tagline} ${flavor.isDark ? styles.lightText : styles.espressoText}`}>
                {flavor.tagline}
              </p>
            </motion.div>
          </div>
        </ScrollColorSection>
      ))}
    </div>
  );
}
