import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { menuCategories } from '../data/menuData';
import { useScrollColorTheme } from '../hooks/useScrollColorTheme';
import ScrollColorSection from '../components/shared/ScrollColorSection';
import SectionHeading from '../components/shared/SectionHeading';
import FlavorCard from '../components/menu/FlavorCard';
import MenuCategoryTabs from '../components/menu/MenuCategoryTabs';
import IceCreamScoopBanner from '../components/menu/IceCreamScoopBanner';
import styles from './Menu.module.css';

export default function Menu() {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);

  // Hook to track scrolling background color based on visible section
  const { activeColor, isDarkText } = useScrollColorTheme('[data-flavor-color]', '#FBF4E8');

  // Handle clicking category tabs (smooth scroll to element)
  const handleTabClick = (categoryId) => {
    setActiveTab(categoryId);
    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 140; // Navbar + Tabs height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Sync tab active state with scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      
      for (const category of menuCategories) {
        const element = document.getElementById(category.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(category.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.menuPageOuter}>
      {/* Sticky background layer */}
      <motion.div 
        className={styles.stickyBg}
        animate={{ backgroundColor: activeColor }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />

      {/* Header Banner */}
      <header className={styles.menuHeader}>
        <div className={`container ${styles.headerContent}`}>
          <span className={styles.eyebrow}>100% Pure Veg Menu</span>
          <h1 className={styles.title}>Crafted to Culinary Perfection</h1>
          <p className={styles.desc}>
            Explore our curated selection of royal faloodas, fresh fruit specialties, and premium ice cream tubs.
          </p>
        </div>
      </header>

      {/* Category Tabs */}
      <MenuCategoryTabs 
        categories={menuCategories} 
        activeCategory={activeTab} 
        onTabClick={handleTabClick} 
      />

      {/* Category Sections */}
      <div className={styles.sectionsContainer}>
        {menuCategories.map((category) => {
          // Choose background color based on first item of the category or a representative color
          const representativeColor = category.items[0]?.colorHex || '#FBF4E8';
          const isCategoryDark = category.items[0]?.isDark || false;

          return (
            <ScrollColorSection
              key={category.id}
              id={category.id}
              colorHex={representativeColor}
              isDark={isCategoryDark}
              className={styles.categorySection}
            >
              <div className={`container ${styles.categoryContainer}`}>
                <SectionHeading 
                  title={category.name} 
                  subtitle="Indulgent Selection" 
                  alignment="center"
                  dark={isCategoryDark}
                />
                
                <p className={`${styles.categoryTagline} ${isCategoryDark ? styles.textLight : styles.textDark}`}>
                  {category.tagline}
                </p>

                {/* Grid of items */}
                <div className={styles.itemsGrid}>
                  {category.items.map((item) => (
                    <FlavorCard 
                      key={item.id} 
                      item={item} 
                      isDarkBackground={isCategoryDark} 
                    />
                  ))}
                </div>

                {/* Scoop Banner special insert */}
                {category.id === 'ice-cream-scoops' && <IceCreamScoopBanner />}
              </div>
            </ScrollColorSection>
          );
        })}
      </div>
    </div>
  );
}
