import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Check } from 'lucide-react';
import SectionHeading from '../shared/SectionHeading';
import storyBg from '../../assets/18.PNG'; // ingredients / lifestyle shot
import styles from './BrandStory.module.css';

export default function BrandStory() {
  return (
    <section className={styles.storySection}>
      <div className={`container ${styles.storyContainer}`}>
        {/* Left Side: Brand Image */}
        <motion.div 
          className={styles.imageCol}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.imageFrame}>
            <img src={storyBg} alt="Handcrafted Premium Falooda Preparation" className={`${styles.storyImage} watermark-hide`} />
            <div className={styles.pureVegTag}>
              <span className={styles.dot}></span>
              <span>100% Pure Veg</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Copy Block */}
        <motion.div 
          className={styles.contentCol}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <SectionHeading 
            title="The Royal Dessert Reborn" 
            subtitle="Our Heritage" 
            alignment="left"
          />
          <p className={styles.teaserText}>
            Mr. Faludawala was born in January 2026 with one promise — bring the royal tradition of rose, saffron, and rabri faloodas to your table, made fresh every day, 100% pure vegetarian, and finished with a touch of silver-leaf indulgence.
          </p>

          <div className={styles.storyFeatures}>
            <div className={styles.featureItem}>
              <Check className={styles.checkIcon} size={16} />
              <span>Traditional Slow-Cooked Rabri Base</span>
            </div>
            <div className={styles.featureItem}>
              <Check className={styles.checkIcon} size={16} />
              <span>Premium Pure-Veg Sourced Saffron & Rose extracts</span>
            </div>
            <div className={styles.featureItem}>
              <Check className={styles.checkIcon} size={16} />
              <span>Rich garnishing with premium sliced whole almonds & pistachios</span>
            </div>
          </div>

          <Link to="/about" className={styles.learnMoreBtn}>
            <span>Discover Our Story</span>
            <Compass size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
