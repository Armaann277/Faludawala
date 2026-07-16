import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import heroBg from '../../assets/16.PNG'; // Royal Rose Falooda
import heroSecondary from '../../assets/2.PNG'; // Ice Cream Tub
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      {/* Background Graphic */}
      <div className={styles.bgWrapper}>
        <img src={heroBg} alt="Royal Rose Falooda Background" className={styles.heroBgImage} />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.heroContainer}`}>
        {/* Hero Copy Info */}
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className={styles.badge}>Pure Veg Premium Dessert</span>
          <h1 className={styles.headline}>Royal Falooda, <br /><span>Freshly Reimagined.</span></h1>
          <p className={styles.subhead}>
            15 signature faloodas. 100% pure veg. Handcrafted with saffron, rose, and premium nuts — freshly launched in 2026.
          </p>

          <div className={styles.buttonGroup}>
            <a 
              href="https://wa.me/919987739992" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.primaryBtn}
            >
              <MessageCircle size={20} />
              <span>Order on WhatsApp</span>
            </a>
            <Link to="/menu" className={styles.secondaryBtn}>
              <span>View Full Menu</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>

        {/* Hero Interactive Showcase Images */}
        <div className={styles.imageShowcase}>
          <motion.div 
            className={styles.mainImageWrapper}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          >
            <img src={heroBg} alt="Royal Rose Falooda" className={styles.mainProductImage} />
          </motion.div>

          <motion.div 
            className={styles.badgeImageWrapper}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
          >
            <img src={heroSecondary} alt="Mr. Faludawala Premium Ice Cream" className={styles.badgeProductImage} />
            <div className={styles.badgeOverlay}>
              <span className={styles.badgeTitle}>100% Pure Veg</span>
              <span className={styles.badgeSub}>Est. Jan 2026</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
