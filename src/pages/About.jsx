import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Sparkles, ChefHat, Check } from 'lucide-react';
import SectionHeading from '../components/shared/SectionHeading';
import valuesImg from '../assets/18.PNG'; // Ingredients/lifestyle shot
import styles from './About.module.css';

export default function About() {
  // TODO(client): founder name or founder quote was not provided. If supplied in the future, insert here.

  const values = [
    {
      icon: <Leaf size={32} className={styles.valueIcon} />,
      title: '100% Pure Veg',
      desc: 'Our entire menu is strictly vegetarian, using natural stabilizers and premium dairy bases.'
    },
    {
      icon: <ChefHat size={32} className={styles.valueIcon} />,
      title: 'Freshly Handcrafted',
      desc: 'Prepared in small, fresh batches daily. No stale mixes or low-grade pre-packaging.'
    },
    {
      icon: <Sparkles size={32} className={styles.valueIcon} />,
      title: 'Premium Ingredients',
      desc: 'Real saffron threads, pure rose extracts, and hand-selected whole almonds and pistachios.'
    },
    {
      icon: <Award size={32} className={styles.valueIcon} />,
      title: 'Royal Recipes',
      desc: 'Reimagining the classic Indian dessert tradition for the modern Instagram-worthy palate.'
    }
  ];

  return (
    <div className={styles.aboutPage}>
      {/* Header section */}
      <section className={styles.aboutHeader}>
        <div className={`container ${styles.headerContent}`}>
          <span className={styles.eyebrow}>Since January 2026</span>
          <h1 className={styles.title}>The Royal Story of Mr. Faludawala</h1>
          <p className={styles.subtitle}>
            Blending traditional royal recipes with modern craft to redefine the premium dessert experience.
          </p>
        </div>
      </section>

      {/* Main Story Block */}
      <section className={styles.storyBlock}>
        <div className={`container ${styles.storyContainer}`}>
          <motion.div 
            className={styles.storyContent}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading title="Reimagining a Royal Legacy" subtitle="Our Vision" alignment="left" />
            <p className={styles.storyText}>
              Launched in January 2026, **Mr. Faludawala** was established with a singular, clear mission: to bring the regal heritage of traditional Indian faloodas to modern dessert lovers. We believe that a true falooda is not just a drink, but a rich, layered dessert experience that engages all your senses.
            </p>
            <p className={styles.storyText}>
              Every ingredient we use has a purpose. From the deep fragrance of pure rose syrup to the rich, golden hue of slow-infused saffron milk, we honor the original recipes of India's royal kitchens while presenting them with clean, modern aesthetics. 
            </p>
            <p className={styles.storyText}>
              Importantly, our entire production line is **100% pure vegetarian**, ensuring that every family can indulge in our dessert range with absolute peace of mind.
            </p>
          </motion.div>

          <motion.div 
            className={styles.storyImageWrapper}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={valuesImg} alt="Fresh Falooda Preparation Ingredients" className={`${styles.storyImg} watermark-hide`} />
            <div className={styles.imageOverlayText}>
              <h4>Handcrafted Premium Quality</h4>
              <p>Fresh daily prep since launch</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Values Grid */}
      <section className={styles.valuesSection}>
        <div className="container">
          <SectionHeading title="Our Core Values" subtitle="What Guides Us" alignment="center" />
          
          <div className={styles.valuesGrid}>
            {values.map((value, idx) => (
              <motion.div 
                key={idx}
                className={styles.valueCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className={styles.iconBox}>{value.icon}</div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDesc}>{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
