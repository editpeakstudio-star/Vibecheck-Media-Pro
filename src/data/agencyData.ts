import { ServiceItem, ProcessStep, WhyChooseItem } from '../types';

export const BRAND = {
  name: 'VibeCheck Media',
  founder: 'Ravi Chauhan',
  tagline: 'We Build Brands. We Create Growth.',
  subtitle: 'A Creative Digital Marketing & Growth Agency.',
  description: 'From powerful content to strategic digital experiences, we help businesses build their identity, connect with their audience, and grow online.',
  email: 'ravi.editco8@gmail.com',
  instagram: 'https://www.instagram.com/vibecheck.media_/?rpxt=MWp4ZzdsZHhycTV0eA==',
  instagramHandle: '@vibecheck.media_',
  whatsappNumber: '+91 73109 68060',
  whatsappRaw: '917310968060',
  phone: '+91 73109 68060',
  logoImage: '/assets/aistudio/IMG-20261116-WA0005_062f2d47.jpg',
  founderBannerImage: '/assets/aistudio/IMG-20261116-WA0006_acdd7f18.jpg',
};

export const getWhatsAppUrl = (customMessage?: string): string => {
  const defaultText = `Hi VibeCheck Media! I'm interested in scaling my brand with your creative digital marketing services.`;
  const text = encodeURIComponent(customMessage || defaultText);
  return `https://wa.me/${BRAND.whatsappRaw}?text=${text}`;
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'video-editing',
    number: '01',
    title: 'Video Editing',
    description: 'Transform raw footage into engaging, professional, and visually powerful content.',
    capabilities: [
      'Instagram Reel Edit',
      'Talking Head',
      'Motion Graphics',
      '3D Animation Edit',
      'UGC Videos',
      'Real Estate',
    ],
    icon: 'Video',
    highlight: 'Pacing, motion design & dynamic retention hooks',
    whatsappMessage: `Hi Ravi & VibeCheck Media! I need professional Video Editing for my brand (Reels / Talking Head / Motion Graphics / 3D Animation / UGC / Real Estate). Let's discuss details!`,
  },
  {
    id: 'script-writing',
    number: '02',
    title: 'Script Writing',
    description: 'Powerful storytelling and engaging scripts designed to capture attention.',
    capabilities: [
      'Reels Scripts',
      'YouTube Scripts',
      'Promotional Scripts',
      'Brand Storytelling',
      'High-Converting Hooks & CTAs',
      'Podcast / Interview Outlines',
    ],
    icon: 'PenTool',
    highlight: 'Psychology-backed narrative structure',
    whatsappMessage: `Hi Ravi & VibeCheck Media! I want to hire your Script Writing services for high-converting video and brand content.`,
  },
  {
    id: 'content-strategy',
    number: '03',
    title: 'Content Strategy',
    description: 'Build a smarter content approach with strategic planning and audience-focused ideas.',
    capabilities: [
      'Content Planning',
      'Content Calendar',
      'Audience Research',
      'Content Ideas & Angles',
      'Brand Positioning',
      'Organic Growth Strategy',
    ],
    icon: 'Compass',
    highlight: 'Data-guided distribution & authority roadmap',
    whatsappMessage: `Hi Ravi & VibeCheck Media! I'm looking for a custom Content Strategy to grow our brand's reach and authority.`,
  },
  {
    id: 'graphic-designing',
    number: '04',
    title: 'Graphic Designing',
    description: 'Create a memorable visual identity through professional and creative designs.',
    capabilities: [
      'Social Media Posts & Carousels',
      'High-CTR YouTube Thumbnails',
      'Promotional Creatives',
      'Brand Graphics & Guidelines',
      'Banners & Posters',
      'Marketing Collateral',
    ],
    icon: 'Palette',
    highlight: 'Signature visual identity that stops the scroll',
    whatsappMessage: `Hi Ravi & VibeCheck Media! I would like to explore your Graphic Designing services for our brand visuals and marketing assets.`,
  },
  {
    id: 'web-development',
    number: '05',
    title: 'Web Development',
    description: 'Modern, responsive, and professional websites designed to strengthen your digital presence.',
    capabilities: [
      'Business Websites',
      'Portfolio Websites',
      'High-Conversion Landing Pages',
      'Agency Websites',
      'Responsive Web Design',
      'Website Redesign & Speed Optimization',
    ],
    icon: 'Code',
    highlight: 'Futuristic aesthetic, ultra-fast performance & mobile-first',
    whatsappMessage: `Hi Ravi & VibeCheck Media! I am looking for custom Web Development / Landing Page design for my brand.`,
  },
  {
    id: 'social-media-management',
    number: '06',
    title: 'Social Media Management',
    description: 'Build a consistent online presence and connect with your audience.',
    capabilities: [
      'Social Media Handling',
      'Content Scheduling & Publishing',
      'Profile Optimization & SEO',
      'Content Management',
      'Engagement Strategy',
      'Brand Consistency & Reporting',
    ],
    icon: 'Share2',
    highlight: 'End-to-end management from concept to community',
    whatsappMessage: `Hi Ravi & VibeCheck Media! I need full Social Media Management to take our channels to the next level.`,
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Creative Thinking',
    description: 'We reject cookie-cutter formulas and bring original concepts, cinematic visual flair, and distinct brand personality to every deliverable.',
    icon: 'Lightbulb',
    metric: 'Original Ideas',
  },
  {
    number: '02',
    title: 'Quality-Focused Work',
    description: 'Every frame, pixel, and line of copy undergoes meticulous polish to reflect the prestige and professionalism of your brand.',
    icon: 'CheckCircle',
    metric: 'Zero Compromise',
  },
  {
    number: '03',
    title: 'Strategic Approach',
    description: 'Creativity without direction is just art. We marry aesthetic excellence with data-backed marketing strategies engineered for ROI.',
    icon: 'Target',
    metric: 'Outcome Driven',
  },
  {
    number: '04',
    title: 'Modern Design',
    description: 'Contemporary design systems, futuristic accents, and hyper-engaging typography that cut through digital noise.',
    icon: 'Layers',
    metric: 'Cutting-Edge',
  },
  {
    number: '05',
    title: 'Clear Communication',
    description: 'Transparent workflows, direct communication via WhatsApp and email, and consistent progress milestones at every phase.',
    icon: 'MessageSquare',
    metric: '24/7 Alignment',
  },
  {
    number: '06',
    title: 'Client-Focused Solutions',
    description: 'Customized packages tailored to your specific goals, timelines, and audience rather than rigid one-size-fits-all plans.',
    icon: 'Users',
    metric: '100% Customized',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'DISCOVER',
    title: 'Understand the Vision & Requirements',
    description: 'We dive deep into your brand identity, business goals, target demographic, competitor landscape, and exact technical requirements.',
    deliverables: ['Brand Discovery Session', 'Requirement Matrix', 'Creative Scope Blueprint'],
    icon: 'Search',
  },
  {
    number: '02',
    phase: 'STRATEGIZE',
    title: 'Develop the Creative & Growth Plan',
    description: 'We formulate the creative angles, narrative hooks, visual direction, content architecture, and strategic growth trajectory.',
    deliverables: ['Creative Moodboard', 'Content Calendar / Wireframes', 'Production Roadmap'],
    icon: 'Crosshair',
  },
  {
    number: '03',
    phase: 'CREATE',
    title: 'Turn Strategy into High-Impact Deliverables',
    description: 'Our production engine crafts the videos, designs, scripts, or web infrastructure with uncompromising attention to detail and precision.',
    deliverables: ['Cinematic Production', 'Asset Master Files', 'Iterative Polish & Review'],
    icon: 'Cpu',
  },
  {
    number: '04',
    phase: 'DELIVER',
    title: 'Launch, Measure & Scale',
    description: 'We deliver final high-resolution assets, coordinate deployment or scheduling, collect viewer feedback, and optimize for sustained growth.',
    deliverables: ['Final Asset Handover', 'Publishing Alignment', 'Performance Review & Next Steps'],
    icon: 'Rocket',
  },
];
