import React from 'react';
import { MessageCircle, MapPin, ExternalLink, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/shared/SectionHeading';
import styles from './Contact.module.css';

// Inline social SVGs for robustness
const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const YoutubeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3v6z"/></svg>
);


export default function Contact() {
  // TODO(client): paste exact address text

  return (
    <div className={styles.contactPage}>
      {/* Header */}
      <section className={styles.contactHeader}>
        <div className={`container ${styles.headerContent}`}>
          <span className={styles.eyebrow}>Connect with us</span>
          <h1 className={styles.title}>We'd Love to Hear From You</h1>
          <p className={styles.subtitle}>
            Order premium faloodas directly on WhatsApp, check our location, or explore our social feeds.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className={styles.contentSection}>
        <div className={`container ${styles.gridContainer}`}>
          {/* Left Column: Direct Action CTAs */}
          <div className={styles.ctaCol}>
            {/* WhatsApp Order Card */}
            <motion.div 
              className={styles.ctaCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.cardHeader}>
                <MessageCircle size={28} className={styles.whatsappIcon} />
                <h3>Direct Ordering</h3>
              </div>
              <p className={styles.cardDesc}>
                We receive order requests directly on WhatsApp. Click below to chat with our team, verify active daily flavors, and place orders.
              </p>
              <a 
                href="https://wa.me/919987739992" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.whatsappBtn}
              >
                <span>Order on WhatsApp</span>
                <ExternalLink size={16} />
              </a>
            </motion.div>

            {/* Timings */}
            <motion.div 
              className={styles.infoCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className={styles.cardHeader}>
                <Clock size={24} className={styles.infoIcon} />
                <h3>Operating Hours</h3>
              </div>
              <ul className={styles.timingsList}>
                <li><strong>Monday - Sunday:</strong> 11:00 AM - 2:00 AM</li>
                <li><strong>Delivery requests:</strong> Closes at 11:00 PM</li>
              </ul>
            </motion.div>
          </div>

          {/* Right Column: Map & Address info */}
          <div className={styles.mapCol}>
            <motion.div 
              className={styles.mapCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className={styles.cardHeader}>
                <MapPin size={28} className={styles.mapIcon} />
                <h3>Find Our Store</h3>
              </div>
              
              <div className={styles.addressBlock}>
                <h4 className={styles.addressTitle}>Store Address</h4>
                <p className={styles.addressText}>
                  Shop No. 2, Skyline Building, Andheri - Kurla Road, Chakala,<br />
                  Next to Divine Child High School (Opp. Domino's Pizza),<br />
                  Andheri East, Mumbai, Maharashtra 400093
                </p>
              </div>

              <div className={styles.mapEmbed}>
                <iframe 
                  src="https://maps.google.com/maps?q=Mr.+Faludawala,+Shop+No.+2,+Skyline+Building,+Andheri+Kurla+Road,+Chakala,+Mumbai+400093&output=embed&z=16" 
                  width="100%" 
                  height="220" 
                  style={{ border: 0, borderRadius: '12px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mr. Faludawala Store Location"
                />
              </div>

              <div className={styles.btnRow}>
                <a 
                  href="https://maps.google.com/maps?q=Shop+No.+2+Skyline+Building+Andheri+Kurla+Road+Chakala+Mumbai+400093" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.mapBtn}
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* Social Channels row */}
              <div className={styles.socialRow}>
                <h4>Follow Our Handles</h4>
                <div className={styles.socialLinks}>
                  <a href="https://www.instagram.com/mr.faludawala?utm_source=qr" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Instagram">
                    <InstagramIcon size={18} />
                    <span>Instagram</span>
                  </a>
                  <a href="https://youtube.com/@mr.faludawala?si=DHkCiklwhjDlcvi6" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="YouTube">
                    <YoutubeIcon size={18} />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
