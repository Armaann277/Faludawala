import React from 'react';
import { MessageCircle } from 'lucide-react';
import styles from './WhatsAppFloatButton.module.css';

export default function WhatsAppFloatButton() {
  return (
    <a 
      href="https://wa.me/919987739992" 
      target="_blank" 
      rel="noopener noreferrer" 
      className={styles.floatBtn}
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={28} className={styles.icon} />
      <span className={styles.tooltip}>Order Now</span>
    </a>
  );
}
