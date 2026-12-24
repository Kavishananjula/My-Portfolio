import type { MyProjectRecord, PortfolioData } from '../types/portfolio';
import myProjectsData from './myProjects.json';

const myProjects = myProjectsData as MyProjectRecord[];

export const DEFAULT_PORTFOLIO: PortfolioData = {
  hero: {
    name: 'Kavishan Anjula',
    roles: ['Mobile App Developer', 'Web Developer'],
    photoUrl: '/legacy-assets/profile-cutout.png',
  },
  myProjects,
  latestProjects: {
    sectionSubtitle: 'Recent work shipped for ambitious founders and global brands.',
    featured: {
      badgeLabel: 'AGRITECH • AUTONOMOUS PRECISION BEEKEEPING',
      title: 'NZ Smart Apiary – Autonomous Predictive Apiary & Digital Twin Platform',
      description1:
        "An enterprise AgriTech SaaS and Digital Twin telemetry platform built for commercial beekeeping operations across New Zealand's Waikato region.",
      description2:
        'Developed with a crisp sunlit SaaS interface, real-time synthetic fleet simulation across 18 apiary stations, interactive Recharts visualizations, and Leaflet geospatial mapping.',
      liveUrl: 'https://nz-smart-apiary.vercel.app/',
      laptopPreviewImage: '/legacy-assets/nz-smart-apiary-preview.png',
      techBadges: [
        { name: 'Next.js 14', label: 'N' },
        { name: 'TypeScript', label: 'TS' },
        { name: 'React', label: 'R' },
        { name: 'Tailwind CSS', label: 'TW' },
        { name: 'Leaflet GIS', label: 'GIS' },
        { name: 'Recharts', label: 'RC' },
        { name: 'Lucide Icons', label: 'UI' },
      ],
      featurePills: [
        'Real-Time GIS Command Center',
        '3D Hive Digital Twins',
        'Bio-Acoustics AI Diagnostics',
        'TSP Harvest Route Optimizer',
      ],
    },
    showcase: {
      heading: 'Mobile App Projects',
      subheading: "Cross-platform mobile applications I've designed & developed",
      mobileSlides: [
        {
          id: 'slide-isuru',
          title: 'IsuruEats',
          subtitle: 'Food Delivery App',
          description:
            'A Sri Lankan street food delivery app with real-time orders, multiple restaurants, and secure payments.',
          techLabels: ['React Native', 'Expo', 'Firebase'],
          link: '#contact',
          iconKey: 'utensils',
          iconColor: '#F97316',
          screen1: '/legacy-assets/isuru-food.jpg',
          screen2: '/legacy-assets/isuru-food.jpg',
          screen3: '/legacy-assets/isuru-food.jpg',
        },
        {
          id: 'slide-bioenhance',
          title: 'BioEnhance',
          subtitle: 'Billing & Inventory App',
          description: 'An offline Android app for product sales, inventory management, and billing.',
          techLabels: ['React Native', 'SQLite', 'PBKDF2'],
          link: '#contact',
          iconKey: 'leaf',
          iconColor: '#16A34A',
          screen1: '/legacy-assets/bioenhance-roots.jpg',
          screen2: '/legacy-assets/bioenhance-roots.jpg',
          screen3: '/legacy-assets/tea-hills.jpg',
        },
        {
          id: 'slide-travel',
          title: 'Travel Booking App',
          subtitle: 'Tours & Hotel Reservation',
          description: 'A travel booking app to explore tours, hotels, and holiday packages across Sri Lanka.',
          techLabels: ['Flutter', 'Dart', 'Firebase'],
          link: '#contact',
          iconKey: 'plane',
          iconColor: '#0284C7',
          screen1: '/legacy-assets/srilanka-beach-palms.jpg',
          screen2: '/legacy-assets/sigiriya-hero.jpg',
          screen3: '/legacy-assets/srilanka-beach-palms.jpg',
        },
      ],
    },
  },
};
