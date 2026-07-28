import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock } from 'lucide-react';
import styles from './Footer.module.css';
import brandLogo from '../../assets/brand-logo.png';

// Inline social SVGs for robustness
const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const YoutubeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3v6z"/></svg>
);

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Brand Block */}
        <div className={styles.brandBlock}>
          <Link to="/" className={styles.logo}>
            <img src={brandLogo} alt="Mr. Faludawala" className={styles.logoImg} />
          </Link>
          <p className={styles.brandDesc}>
            Royal Indian dessert tradition made fresh, premium, and 100% pure vegetarian.
          </p>
          <div className={styles.socials}>
            <a href="https://wa.me/919987739992" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
              <MessageCircle size={20} />
            </a>
            <a href="https://www.instagram.com/mr.faludawala?utm_source=qr" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href="https://youtube.com/@mr.faludawala?si=DHkCiklwhjDlcvi6" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="YouTube">
              <YoutubeIcon size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.linksBlock}>
          <h3 className={styles.blockTitle}>Quick Links</h3>
          <ul className={styles.linksList}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Find Us */}
        <div className={styles.contactBlock}>
          <h3 className={styles.blockTitle}>Store Location</h3>
          <p className={styles.address}>
            Shop No. 2, Skyline Building,<br />
            Andheri - Kurla Road, Chakala,<br />
            Andheri East, Mumbai 400093
          </p>
          <div className={styles.hours}>
            <Clock size={14} className={styles.hoursIcon} />
            <span className={styles.hoursLabel}>Open Daily</span>
            <span className={styles.hoursTime}>11:00 AM – 2:00 AM</span>
          </div>
          <div className={styles.mapEmbed}>
            <iframe 
              src="https://maps.google.com/maps?q=Mr.+Faludawala,+Shop+No.+2,+Skyline+Building,+Andheri+Kurla+Road,+Chakala,+Mumbai+400093&output=embed&z=15" 
              width="100%" 
              height="180" 
              style={{ border: 0, borderRadius: '10px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mr. Faludawala Location"
            />
          </div>
          <a 
            href="https://maps.google.com/maps?q=Shop+No.+2+Skyline+Building+Andheri+Kurla+Road+Chakala+Mumbai+400093" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.mapButton}
          >
            <MapPin size={18} />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>© 2026 Mr. Faludawala. All rights reserved.</p>
          <span className={styles.vegBadge}>100% Pure Vegetarian</span>
        </div>
      </div>

      <div className={styles.creditBar}>
        <p className={styles.creditText}>
          Designed & Developed by{' '}
          <a href="https://westmere.io" target="_blank" rel="noopener noreferrer" className={styles.creditLink}>
            Westmere
          </a>
        </p>
      </div>
    </footer>
  );
}
