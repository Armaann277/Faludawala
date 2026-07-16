import React from 'react';
import styles from './SectionHeading.module.css';

export default function SectionHeading({ title, subtitle, alignment = 'center', dark = false }) {
  return (
    <div className={`${styles.headingContainer} ${styles[alignment]} ${dark ? styles.dark : ''}`}>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.royalDivider}>
        <span className={styles.line}></span>
        <span className={styles.diamond}></span>
        <span className={styles.line}></span>
      </div>
    </div>
  );
}
