
import { Project, ProjectCategory } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    slug: 'scansync',
    title: 'ScanSync',
    tagline: 'Real-time precision for modern operations.',
    category: ProjectCategory.Engineering,
    client: 'Industrial Operations Group',
    location: 'Nashik, MH',
    industry: 'Manufacturing & Logistics',
    resultHeadline: 'Zero-Latency Visibility Across the Supply Chain',
    summary: 'A QR-based task tracking system designed to eliminate manual errors and provide instant operational transparency.',
    challenge: 'The client faced significant challenges with manual data entry, leading to frequent errors and a total lack of real-time oversight. Paper-based logs meant management was always looking at "yesterday\'s data," making proactive adjustments impossible.',
    engineeringApproach: 'We utilized FastAPI for its high performance and asynchronous capabilities to handle real-time data synchronization. The frontend was built with React.js to provide an intuitive dashboard for managers.',
    engineeringDetails: [
      'Asynchronous Backend: Leveraged FastAPI and Python to handle concurrent QR scan events with sub-50ms response times.',
      'Dashboard Real-time Sync: Utilized WebSockets for instant state updates without manual refreshing.',
      'Database Optimization: PostgreSQL with optimized indexing for rapid search and historical analysis.',
      'Containerized Infrastructure: Dockerized deployment ensures environmental parity from development to the factory floor.'
    ],
    techStack: ['FastAPI', 'React.js', 'PostgreSQL', 'Docker'],
    features: [
      'Instant QR Code Task Validation',
      'Real-time Management Dashboard',
      'Automated Reporting & Analytics',
      'Offline-First Data Capture'
    ],
    impact: ['95% reduction in errors', 'Real-time oversight', '20% efficiency gain'],
    stats: [
      { label: 'Error Reduction', value: '95%' },
      { label: 'Operational Speed', value: '+20%' },
      { label: 'Visibility', value: '100%' }
    ],
    testimonial: {
      quote: "ScanSync solved our manual error problem overnight. Their engineering is precise and their support is unparalleled.",
      author: "Logistics Director, Nashik"
    },
    heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    ],
    galleryCaptions: [
      'The primary dashboard showing real-time facility throughput.',
      'Mobile interface optimized for rugged warehouse scanning environments.'
    ]
  },
  {
    id: 'branding-vora',
    slug: 'vora',
    title: 'Vora',
    tagline: 'The architecture of silence.',
    category: ProjectCategory.Branding,
    client: 'Vora Living',
    location: 'London, UK',
    industry: 'High-End Retail',
    resultHeadline: 'Redefining Luxury Through Minimalist Precision',
    summary: 'A pure brand creation project for a premium lifestyle label, emphasizing negative space and structural elegance.',
    challenge: 'Vora Living sought to enter the competitive London luxury market with a brand that communicated quality without noise. They needed an identity that felt established yet avant-garde, speaking to a demographic that values "quiet luxury."',
    engineeringApproach: 'Designed a high-fidelity visual asset pipeline to ensure the digital presence mirrored the physical brand texture.',
    engineeringDetails: [
      'Custom image masking for architectural product reveals.',
      'Performance-optimized high-res editorial layout.',
      'Fluid typography systems for varied viewport scales.'
    ],
    brandingApproach: 'Structural minimalism. We developed a visual language based on the concept of "The Architecture of Silence," using heavy negative space and geometric balance.',
    brandingDetails: [
      'Logo Archetype: A modular geometric wordmark representing structural stability.',
      'Color Theory: A restricted palette of Obsidian, Bone, and Polished Silver.',
      'Materiality: Guidelines for tactile applications including textured stone and raw silk.',
      'Packaging: A minimalist unboxing experience using recyclable premium cardstock.'
    ],
    techStack: ['Adobe Creative Suite', 'Figma', 'React.js', 'Framer Motion'],
    features: [
      'Geometric Wordmark System',
      'Tactile Packaging Guidelines',
      'Editorial Direction & Photography',
      'Spatial Identity Strategy'
    ],
    impact: ['Global retail partnership', 'Featured in Vogue Living', 'Premium market positioning'],
    stats: [
      { label: 'Market Interest', value: 'High' },
      { label: 'Brand Recall', value: '82%' },
      { label: 'Clarity Index', value: '100%' }
    ],
    testimonial: {
      quote: "nerdtech understood that for us, silence is the ultimate luxury. Vora is now a complete sensory experience.",
      author: "Creative Director, Vora Living"
    },
    heroImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1491633589863-4479f7f010ae?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800'
    ],
    galleryCaptions: [
      'Structural packaging prototypes with debossed geometric accents.',
      'Digital Lookbook layout focusing on negative space.'
    ]
  },
  {
    id: 'branding-homeatz',
    slug: 'homeatz',
    title: 'Homeatz',
    tagline: 'Culinary stories, delivered home.',
    category: ProjectCategory.Branding,
    client: 'Homeatz Gourmet',
    location: 'Mumbai, IN',
    industry: 'Food & Beverage',
    resultHeadline: 'Crafting the Visual Soul of Modern Dining',
    summary: 'A comprehensive brand transformation for a high-end food delivery service, focusing on warmth, authenticity, and premium aesthetics.',
    challenge: 'Homeatz needed to transition from a local delivery startup to a premium lifestyle brand. The challenge was to create a visual identity that felt as warm as a home-cooked meal but as sophisticated as a Michelin-star restaurant.',
    engineeringApproach: 'Focus on high-fidelity visual storytelling through a performant, image-optimized web presence.',
    engineeringDetails: [
      'Visual asset pipeline for massive 4K imagery.',
      'Subtle motion design to guide user appetite.',
      'Responsive design focused on high-end mobile devices.'
    ],
    brandingApproach: 'We developed a narrative-led identity centered around "The Art of the Meal." The visual language uses deep earth tones and a bespoke serif typeface.',
    brandingDetails: [
      'Logo Evolution: Moving from a generic "plate" icon to a sophisticated wordmark.',
      'Color Palette: Warm saffron, charcoal black, and ivory cream.',
      'Packaging: Recyclable, premium textured paper with copper foil stamping.',
      'Digital Identity: A minimalist website focused on macro-photography.'
    ],
    techStack: ['Adobe Creative Suite', 'Figma', 'React.js', 'Framer Motion'],
    features: [
      'Bespoke Visual Language',
      'Premium Packaging System',
      'Social Media Narrative Strategy',
      'High-End Digital Storefront'
    ],
    impact: ['40% increase in premium orders', 'Successful Mumbai rollout', 'Featured in Design Digest'],
    stats: [
      { label: 'Brand Equity', value: '+45%' },
      { label: 'Premium Segment', value: '40%' },
      { label: 'Social Reach', value: '250k' }
    ],
    testimonial: {
      quote: "nerdtech didn't just design a logo; they built the heart of our brand.",
      author: "Founder, Homeatz Gourmet"
    },
    heroImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
    ],
    galleryCaptions: [
      'Packaging concepts using premium textures and foil stamping.',
      'Editorial-style product photography guidelines.'
    ]
  },
  {
    id: '3',
    slug: 'herdhelp',
    title: 'HerdHelp',
    tagline: 'Empowering farmers with unified livestock intelligence.',
    category: ProjectCategory.Engineering,
    client: 'AgriTech Solutions',
    location: 'Alabama, USA',
    industry: 'Agriculture',
    resultHeadline: 'Scaling Livestock Management Across Continents',
    summary: 'A cross-platform ecosystem designed to help farmers track diverse livestock and manage farm health from any device.',
    challenge: 'Farmers in rural Alabama needed a unified system to track diverse livestock across different devices without losing data in low-connectivity areas.',
    engineeringApproach: 'We developed a robust backend using Python Django for reliable data synchronization and complex relationships.',
    engineeringDetails: [
      'Robust Data Modeling: Django ORM handles complex relationships.',
      'Offline-First Sync: Custom logic for low-connectivity environments.',
      'Cross-Platform Logic: Shared code between mobile and web applications.'
    ],
    techStack: ['Python Django', 'React Native', 'React.js', 'PostGIS'],
    features: [
      'Multi-device Data Synchronization',
      'Health & Reproduction Tracking',
      'Geofencing for Grazing Management'
    ],
    impact: ['Centralized management', '99.9% uptime', '92% adoption rate'],
    stats: [
      { label: 'Livestock Tracked', value: '50k+' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'User Adoption', value: '92%' }
    ],
    testimonial: {
      quote: "nerdtech didn't just build our app; they gave our farm a future.",
      author: "Owner, AgriTech Solutions"
    },
    heroImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1527859282244-6a9f5796b358?auto=format&fit=crop&q=80&w=800'
    ],
    galleryCaptions: [
      'Visual mapping of grazing zones.',
      'Comprehensive health record view.'
    ]
  }
];
