import React from 'react';
import { Sparkles, Calendar, ShieldCheck, Heart } from 'lucide-react';
import AnimatedCounter from '../shared/AnimatedCounter';
import styles from './SignatureStrip.module.css';

export default function SignatureStrip() {
  const stats = [
    {
      icon: <Sparkles className={styles.icon} />,
      end: '15',
      suffix: '+',
      label: 'Signature Flavors'
    },
    {
      icon: <ShieldCheck className={styles.icon} />,
      end: '100',
      suffix: '%',
      label: 'Pure Veg Ingredients'
    },
    {
      icon: <Calendar className={styles.icon} />,
      end: '2026',
      suffix: '',
      label: 'Freshly Launched'
    },
    {
      icon: <Heart className={styles.icon} />,
      end: '100',
      suffix: '%',
      label: 'Handcrafted Daily'
    }
  ];

  return (
    <section className={styles.stripSection} style={{ position: 'relative', zIndex: 1 }}>
      <div className={`container ${styles.stripContainer}`}>
        {stats.map((stat, idx) => (
          <div key={idx} className={styles.statCard}>
            <div className={styles.iconWrapper}>{stat.icon}</div>
            <div className={styles.statInfo}>
              <h3 className={styles.number}>
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </h3>
              <p className={styles.label}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
