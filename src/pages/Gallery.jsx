import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import SectionHeading from '../components/shared/SectionHeading';
import styles from './Gallery.module.css';

// Inline Instagram SVG
const InstagramIcon = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);


// Import all 17 images with exact case-sensitive paths
import img2 from '../assets/2.PNG';
import img3 from '../assets/3.PNG';
import img4 from '../assets/4.PNG';
import img5 from '../assets/5.PNG';
import img6 from '../assets/6.PNG';
import img7 from '../assets/7.PNG';
import img8 from '../assets/8.PNG';
import img9 from '../assets/9.PNG';
import img10 from '../assets/10.PNG';
import img11 from '../assets/11.PNG';
import img12 from '../assets/12.PNG';
import img13 from '../assets/13.PNG';
import img14 from '../assets/14.PNG';
import img15 from '../assets/15.PNG';
import img16 from '../assets/16.PNG';
import img17 from '../assets/17.PNG';
import img18 from '../assets/18.PNG';

const ALL_IMAGES = [
  { id: 2, src: img2, alt: 'Mr. Faludawala Premium Ice Cream Tub' },
  { id: 3, src: img3, alt: 'The Classic Falooda' },
  { id: 4, src: img4, alt: 'The Paan Gulkand Special Falooda' },
  { id: 5, src: img5, alt: 'The Kesar Badam Special Falooda' },
  { id: 6, src: img6, alt: 'The Kesar Pista Special Falooda' },
  { id: 7, src: img7, alt: 'The Sitafal Special Falooda' },
  { id: 8, src: img8, alt: 'The Strawberry Special Falooda' },
  { id: 9, src: img9, alt: 'The Belgian Choco Blast Falooda' },
  { id: 10, src: img10, alt: 'The Tender Coconut Cloud Falooda' },
  { id: 11, src: img11, alt: 'The Crunchy Oreo Falooda' },
  { id: 12, src: img12, alt: 'The Lotus Biscoff Magic Falooda' },
  { id: 13, src: img13, alt: 'The Classic Chocolate Falooda' },
  { id: 14, src: img14, alt: 'The Black Currant Blast Falooda' },
  { id: 15, src: img15, alt: 'The Dry Fruits Maharaja Falooda' },
  { id: 16, src: img16, alt: 'The Royal Rose Falooda' },
  { id: 17, src: img17, alt: 'The Loaded Mango Falooda' },
  { id: 18, src: img18, alt: 'Artisanal Preparation Ingredients Showcase' }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (img) => {
    setSelectedImage(img);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className={styles.galleryPage}>
      {/* Header */}
      <section className={styles.galleryHeader}>
        <div className={`container ${styles.headerContent}`}>
          <span className={styles.eyebrow}>Visual Feast</span>
          <h1 className={styles.title}>Our Dessert Gallery</h1>
          <p className={styles.subtitle}>
            A curated visual showcase of our premium pure-veg faloodas and ice cream scoop offerings.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.masonryGrid}>
            {ALL_IMAGES.map((img) => (
              <motion.div 
                key={img.id}
                className={styles.gridItem}
                onClick={() => openLightbox(img)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
              >
                <img src={img.src} alt={img.alt} className={styles.galleryImg} />
                <div className={styles.overlay}>
                  <ZoomIn size={24} className={styles.zoomIcon} />
                  <span className={styles.overlayTitle}>{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Spotlight Banner */}
      <section className={styles.instagramCTA}>
        <div className="container">
          <div className={styles.ctaCard}>
            <InstagramIcon size={36} className={styles.instaLogo} />
            <h2>Craving More Royal Indulgence?</h2>
            <p>We share daily aesthetic stories, client reels, and new flavor launches on our social handles.</p>
            <a 
              href="https://www.instagram.com/mr.faludawala" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.followBtn}
            >
              <span>Follow us on Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close Lightbox">
              <X size={30} />
            </button>
            <motion.div 
              className={styles.lightboxCard}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.alt} className={styles.lightboxImg} />
              <div className={styles.lightboxFooter}>
                <h3>{selectedImage.alt}</h3>
                <span className={styles.pureVegText}>100% Pure Veg</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
