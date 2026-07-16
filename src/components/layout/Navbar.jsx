import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, Crown } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        {/* Brand Logotype */}
        <Link to="/" className={styles.logoLink}>
          <div className={styles.logoContainer}>
            <Crown size={24} className={styles.logoIcon} />
            <span className={styles.logoText}>Mr. Faludawala</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className={styles.desktopMenu}>
          <Link to="/" className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}>Home</Link>
          <Link to="/menu" className={`${styles.navLink} ${location.pathname === '/menu' ? styles.active : ''}`}>Menu</Link>
          <Link to="/about" className={`${styles.navLink} ${location.pathname === '/about' ? styles.active : ''}`}>About</Link>
          <Link to="/gallery" className={`${styles.navLink} ${location.pathname === '/gallery' ? styles.active : ''}`}>Gallery</Link>
          <Link to="/contact" className={`${styles.navLink} ${location.pathname === '/contact' ? styles.active : ''}`}>Contact</Link>
        </div>

        {/* WhatsApp CTA Button */}
        <div className={styles.ctaContainer}>
          <a 
            href="https://wa.me/919987739992" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.whatsappButton}
          >
            <MessageCircle size={18} />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger toggle */}
        <button className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${isOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.mobileLinks}>
          <Link to="/" className={`${styles.mobileLink} ${location.pathname === '/' ? styles.activeMobile : ''}`}>Home</Link>
          <Link to="/menu" className={`${styles.mobileLink} ${location.pathname === '/menu' ? styles.activeMobile : ''}`}>Menu</Link>
          <Link to="/about" className={`${styles.mobileLink} ${location.pathname === '/about' ? styles.activeMobile : ''}`}>About</Link>
          <Link to="/gallery" className={`${styles.mobileLink} ${location.pathname === '/gallery' ? styles.activeMobile : ''}`}>Gallery</Link>
          <Link to="/contact" className={`${styles.mobileLink} ${location.pathname === '/contact' ? styles.activeMobile : ''}`}>Contact</Link>
          <a 
            href="https://wa.me/919987739992" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.mobileWhatsappBtn}
          >
            <MessageCircle size={20} />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
