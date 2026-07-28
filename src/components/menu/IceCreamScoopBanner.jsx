import React from 'react';
import { motion } from 'framer-motion';
import scoopImg from '../../assets/2.PNG'; // Tub hero shot
import styles from './IceCreamScoopBanner.module.css';

export default function IceCreamScoopBanner() {
  return (
    <div className={styles.bannerContainer}>
      <div className={`container ${styles.bannerInner}`}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src={scoopImg} alt="Premium Ice Cream Scoop Tub" className={`${styles.bannerImg} watermark-hide`} />
        </motion.div>
        
        <motion.div 
          className={styles.contentWrapper}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className={styles.badge}>Pure Indulgence</span>
          <h2 className={styles.title}>Premium Ice Cream Scoops — Pure Veg</h2>
          <p className={styles.subtitle}>
            Explore our artisanal, dense, 100% vegetarian scoop options crafted to pair perfectly with your favorite toppings or stand alone as a royal treat.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
