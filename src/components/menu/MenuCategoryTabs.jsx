import React from 'react';
import styles from './MenuCategoryTabs.module.css';

export default function MenuCategoryTabs({ categories, activeCategory, onTabClick }) {
  return (
    <div className={styles.tabsContainer}>
      <div className={styles.tabsWrapper}>
        {categories.map((category) => (
          <button
            key={category.id}
            className={`${styles.tabBtn} ${activeCategory === category.id ? styles.activeTab : ''}`}
            onClick={() => onTabClick(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
