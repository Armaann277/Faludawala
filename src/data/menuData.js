// Import menu images with exact case-sensitive paths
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

export const menuCategories = [
  {
    id: 'royal-traditional',
    name: 'Royal & Traditional',
    tagline: 'Timeless recipe traditions with saffron, rose, rabri, and royal garnishes.',
    items: [
      {
        id: 'classic-falooda',
        name: 'The Classic Falooda',
        description: 'A Timeless Rose & Saffron Milkshake with Premium Nuts',
        image: img3,
        colorHex: '#E39CB3',
        isDark: false
      },
      {
        id: 'royal-rose-falooda',
        name: 'The Royal Rose Falooda',
        description: 'Pure Rose Bliss',
        image: img16,
        colorHex: '#8E2A48',
        isDark: true
      },
      {
        id: 'kesar-badam-special',
        name: 'The Kesar Badam Special Falooda',
        description: 'A Rich, Saffron & Almond Delicacy',
        image: img5,
        colorHex: '#D9A441',
        isDark: false
      },
      {
        id: 'kesar-pista-special',
        name: 'The Kesar Pista Special Falooda',
        description: 'A Rich, Saffron & Pistachio Delicacy',
        image: img6,
        colorHex: '#B7C285',
        isDark: false
      },
      {
        id: 'dry-fruits-maharaja',
        name: 'The Dry Fruits Maharaja Falooda',
        description: 'Opulent Dry Fruits',
        image: img15,
        colorHex: '#C9A227',
        isDark: false
      },
      {
        id: 'paan-gulkand-special',
        name: 'The Paan Gulkand Special Falooda',
        description: 'An Exotic, Rose & Betel Leaf Delicacy',
        image: img4,
        colorHex: '#8FAE6B',
        isDark: false
      }
    ]
  },
  {
    id: 'fruity-fresh',
    name: 'Fruity & Fresh',
    tagline: 'Bursting with real fruits and refreshing natural flavor combinations.',
    items: [
      {
        id: 'loaded-mango-falooda',
        name: 'The Loaded Mango Falooda',
        description: 'Pure Mango Bliss',
        image: img17,
        colorHex: '#F0932B',
        isDark: false
      },
      {
        id: 'strawberry-special-falooda',
        name: 'The Strawberry Special Falooda',
        description: 'A Refreshing Strawberry Delicacy',
        image: img8,
        colorHex: '#E4536B',
        isDark: true
      },
      {
        id: 'black-currant-blast',
        name: 'The Black Currant Blast Falooda',
        description: 'Exotic Berry Creaminess',
        image: img14,
        colorHex: '#5B2A6E',
        isDark: true
      },
      {
        id: 'tender-coconut-cloud',
        name: 'The Tender Coconut Cloud Falooda',
        description: 'Tropical Paradise Bliss',
        image: img10,
        colorHex: '#FAF6EF',
        isDark: false
      },
      {
        id: 'sitafal-special-falooda',
        name: 'The Sitafal Special Falooda',
        description: 'A Rich, Creamy Sitafal Delicacy',
        image: img7,
        colorHex: '#EDE0C8',
        isDark: false
      }
    ]
  },
  {
    id: 'choco-cookie',
    name: 'Choco & Cookie',
    tagline: 'Decadent chocolate layers, cookie crumbles, and rich premium toppings.',
    items: [
      {
        id: 'belgian-choco-blast',
        name: 'The Belgian Choco Blast Falooda',
        description: 'Indulgent Chocolate Explosion',
        image: img9,
        colorHex: '#3B2418',
        isDark: true
      },
      {
        id: 'classic-chocolate-falooda',
        name: 'The Classic Chocolate Falooda',
        description: 'Velvety Cocoa Bliss',
        image: img13,
        colorHex: '#4A2E20',
        isDark: true
      },
      {
        id: 'crunchy-oreo-falooda',
        name: 'The Crunchy Oreo Falooda',
        description: 'Indulgent Chocolate Cookie Blast',
        image: img11,
        colorHex: '#5E4A3D',
        isDark: true
      },
      {
        id: 'lotus-biscoff-magic',
        name: 'The Lotus Biscoff Magic Falooda',
        description: 'Caramelized Cookie Dream',
        image: img12,
        colorHex: '#C08A45',
        isDark: false
      }
    ]
  },
  {
    id: 'ice-cream-scoops',
    name: 'Premium Ice Cream Scoops',
    tagline: 'Rich, dense, 100% pure vegetarian scoop range.',
    items: [
      {
        id: 'premium-ice-cream-scoop',
        name: 'Mr. Faludawala Premium Ice Cream Scoop',
        description: '100% Pure Veg',
        image: img2,
        colorHex: '#FAF6EF',
        isDark: false
      }
    ]
  }
];

// Flavour Color Map directly from Section 5.2 for easy access
export const flavorColorMap = {
  'classic-falooda': '#E39CB3',
  'royal-rose-falooda': '#8E2A48',
  'paan-gulkand-special': '#8FAE6B',
  'kesar-badam-special': '#D9A441',
  'kesar-pista-special': '#B7C285',
  'sitafal-special-falooda': '#EDE0C8',
  'strawberry-special-falooda': '#E4536B',
  'belgian-choco-blast': '#3B2418',
  'classic-chocolate-falooda': '#4A2E20',
  'tender-coconut-cloud': '#FAF6EF',
  'crunchy-oreo-falooda': '#5E4A3D',
  'lotus-biscoff-magic': '#C08A45',
  'black-currant-blast': '#5B2A6E',
  'dry-fruits-maharaja': '#C9A227',
  'loaded-mango-falooda': '#F0932B',
  'premium-ice-cream-scoop': '#FAF6EF'
};

export const extraImages = {
  lifestyle: img18
};
