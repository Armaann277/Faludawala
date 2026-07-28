import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../shared/SectionHeading';
import styles from './InstagramGallery.module.css';

// Inline Instagram SVG
const InstagramIcon = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);


// Import curated grid images
import img3 from '../../assets/3.PNG';
import img4 from '../../assets/4.PNG';
import img5 from '../../assets/5.PNG';
import img6 from '../../assets/6.PNG';
import img7 from '../../assets/7.PNG';
import img8 from '../../assets/8.PNG';
import img9 from '../../assets/9.PNG';
import img10 from '../../assets/10.PNG';

const GALLERY_IMAGES = [
  { src: img3, alt: 'The Classic Falooda' },
  { src: img4, alt: 'The Paan Gulkand Special' },
  { src: img5, alt: 'The Kesar Badam Special' },
  { src: img6, alt: 'The Kesar Pista Special' },
  { src: img7, alt: 'The Sitafal Special' },
  { src: img8, alt: 'The Strawberry Special' },
  { src: img9, alt: 'The Belgian Choco Blast' },
  { src: img10, alt: 'The Tender Coconut Cloud' }
];

export default function InstagramGallery() {
  return (
    <section className={styles.gallerySection}>
      <div className="container">
        <SectionHeading 
          title="Social Spotlight" 
          subtitle="Follow Our Journey" 
          alignment="center"
        />
        
        <p className={styles.subtext}>
          Join our growing community and stay updated with new flavor drops and behind-the-scenes craft.
        </p>

        {/* Gallery Grid */}
        <div className={styles.gridContainer}>
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.a 
              key={idx}
              href="https://www.instagram.com/mr.faludawala?utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gridCard}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <img src={img.src} alt={img.alt} className={`${styles.cardImage} watermark-hide`} />
              <div className={styles.hoverOverlay}>
                <InstagramIcon className={styles.instaIcon} size={24} />
                <span className={styles.overlayText}>@mr.faludawala</span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Follow CTA Button */}
        <div className={styles.ctaWrapper}>
          <a 
            href="https://www.instagram.com/mr.faludawala?utm_source=qr" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.followBtn}
          >
            <InstagramIcon size={20} />
            <span>Follow Us on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
