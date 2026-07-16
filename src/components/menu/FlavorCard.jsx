import React from 'react';
import { Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './FlavorCard.module.css';

export default function FlavorCard({ item, isDarkBackground = false }) {
  // TODO(client): prices not provided for any item — leave price fields empty/hidden in the UI until supplied

  return (
    <motion.div 
      className={`${styles.card} ${isDarkBackground ? styles.cardDark : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.productImg} />
        <div className={styles.vegBadge}>
          <Leaf size={12} className={styles.vegIcon} />
          <span>Pure Veg</span>
        </div>
      </div>
      
      <div className={styles.details}>
        <h3 className={`${styles.itemName} ${isDarkBackground ? styles.nameLight : styles.nameDark}`}>
          {item.name}
        </h3>
        <p className={`${styles.description} ${isDarkBackground ? styles.descLight : styles.descDark}`}>
          {item.description}
        </p>
        
        {/* // TODO(client): if prices are provided in the future, render them here */}
      </div>
    </motion.div>
  );
}
