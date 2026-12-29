export interface ProjectData {
  id: "mits-sadhana" | "flora-interiors-hub" | "cafewala";
  name: string;
  shortName: string;
  category: string;
  pillBadge: string;
  tagline: string;
  subHeader: string;
  videoSrc: string;
  browserUrl: string;
  liveUrl?: string;
  statusBadge: string;
  clientBadge: string;
  headline: string;
  description: string;
  capabilities: string[];
  techStack: string[];
  architectureDetails: { title: string; desc: string }[];
  impactStats: { stat: string; label: string; desc: string }[];
  appLinks?: { label: string; url: string; badge: string }[];
  ctaTitle: string;
  whatsappMessage: string;
}

export interface MobileAppItem {
  id: string;
  name: string;
  roleTag: string;
  headline: string;
  category: string;
  storeUrl: string;
  packageId?: string;
  rating: string;
  downloads: string;
  badgeText: string;
  description: string;
  features: string[];
  techStack: string[];
}

export const projectsData: ProjectData[] = [
  {
    id: "mits-sadhana",
    name: "MITS Sadhana",
    shortName: "MITS Sadhana",
    category: "Spiritual Tech & AI",
    pillBadge: "Live Production",
    tagline: "AI-Powered Vedic Spiritual Ecosystem & Ritual Booking",
    subHeader:
      "Where modern software engineering meets sacred Vedic traditions—verified Pandit bookings, doorstep Samagri delivery, and 24/7 AI spiritual mentorship.",
    videoSrc: "/mits-sadhana.mp4",
    browserUrl: "https://mitssadhana.in",
    liveUrl: "https://mitssadhana.in/",
    statusBadge: "LIVE IN PRODUCTION",
    clientBadge: "MITS Sadhana",
    headline: "AI-Powered Vedic Platform & Pandit Booking Engine",
    description:
      "Techlifa Technologies engineered MITS Sadhana as an end-to-end spiritual technology sanctuary—bringing verified Pandit bookings, doorstep sacred Samagri kits, 24/7 Vedic AI mentorship, and pan-India UPI checkout.",
    capabilities: [
      "Online Pandit & Vedic Havan Booking",
      "Doorstep Sacred Samagri Delivery Kit",
      "24/7 AI Spiritual Guide & Shloka Insights",
      "Pan-India Razorpay / UPI Instant Checkout",
    ],
    techStack: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AI Mentor Engine",
      "Razorpay / UPI",
      "Tailwind CSS",
      "Cloud CDN",
    ],
    architectureDetails: [
      {
        title: "24/7 Vedic AI Knowledge Engine",
        desc: "Custom conversational assistant providing authentic Vedic shloka explanations and ritual guidance.",
      },
      {
        title: "Verified Pandit Scheduling",
        desc: "Automated booking calendar matching certified Purohits with devotee locations and auspicious muhurats.",
      },
      {
        title: "Sacred Kit E-Commerce",
        desc: "Full checkout pipeline for pure Havan and Puja samagri with delivery tracking and UPI deep-linking.",
      },
    ],
    impactStats: [
      {
        stat: "10,000+",
        label: "Devotees Served",
        desc: "Sacred Havans and daily sadhana sessions coordinated seamlessly.",
      },
      {
        stat: "99.98%",
        label: "Platform Uptime",
        desc: "Zero downtime during major auspicious festive peaks.",
      },
      {
        stat: "<800ms",
        label: "AI Response",
        desc: "Sub-second spiritual query resolution with contextual references.",
      },
    ],
    ctaTitle: "MITS Sadhana - Vedic Spiritual Tech Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your live work on MITS Sadhana (https://mitssadhana.in) and want to build a high-performance web platform.",
  },
  {
    id: "flora-interiors-hub",
    name: "Flora Interiors Hub",
    shortName: "Flora Interiors",
    category: "Luxury Architecture & Showroom",
    pillBadge: "Live Production",
    tagline: "Luxury Interior Design & Architectural Material Showroom",
    subHeader:
      "A bespoke digital flagship for Flora Interiors Hub—showcasing architectural marble slabs, herringbone oak flooring, fluted walnut panels, modular kitchens, and turnkey consultations.",
    videoSrc: "/flora-interiors-hub.mp4",
    browserUrl: "https://florainteriorshub.com",
    liveUrl: "https://florainteriorshub.com/",
    statusBadge: "LIVE IN PRODUCTION",
    clientBadge: "Flora Interiors Hub",
    headline: "Luxury Architectural Showroom & Turnkey Interior Platform",
    description:
      "Techlifa Technologies designed and built a refined editorial showcase for Flora Interiors Hub—presenting curated architectural materials, modular kitchens, bespoke lighting, and high-converting showroom consultation flows.",
    capabilities: [
      "Editorial Material & Finishes Catalog",
      "Modular Kitchen & Bespoke Furniture Showcase",
      "Instant Showroom Consultation & WhatsApp Lead Flow",
      "Sub-Second High-Res Image & Motion Optimization",
    ],
    techStack: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "SEO Schema",
      "Vercel Edge",
    ],
    architectureDetails: [
      {
        title: "High-Craft Visual Material Gallery",
        desc: "Fluid editorial presentation for architectural marble, fluted panels, and designer lighting without layout shift.",
      },
      {
        title: "Consultation & Showroom Booking",
        desc: "Frictionless inquiry pipeline connecting homeowners and architects directly to showroom specialists.",
      },
      {
        title: "Performance-First Media Pipeline",
        desc: "Aggressive asset optimization delivering rich visual lookbooks under 1 second on mobile 4G/5G.",
      },
    ],
    impactStats: [
      {
        stat: "99 / 100",
        label: "Lighthouse Speed",
        desc: "Blazing-fast visual lookbook experience across desktop and mobile.",
      },
      {
        stat: "3.2x",
        label: "Consultation Leads",
        desc: "Streamlined showroom inquiry flow boosted qualified design bookings.",
      },
      {
        stat: "100%",
        label: "Mobile Responsive",
        desc: "Pixel-accurate typography and gallery grids on every screen size.",
      },
    ],
    ctaTitle: "Flora Interiors Hub - Luxury Interior Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your work on Flora Interiors Hub (https://florainteriorshub.com) and want to build a luxury brand website.",
  },
  {
    id: "cafewala",
    name: "Cafewala",
    shortName: "Cafewala",
    category: "Hospitality & Commerce",
    pillBadge: "Startup Build",
    tagline: "High-Speed Hospitality & QR Quick Commerce Engine",
    subHeader:
      "A modern cafe digital ordering and brand platform engineered for fluid 60fps engagement, contactless QR table ordering, and instant UPI checkout.",
    videoSrc: "/cafewala-showcase.mp4",
    browserUrl: "production-build://cafewala.app",
    statusBadge: "LAUNCHED & OPERATING",
    clientBadge: "Cafewala Startup",
    headline: "Next-Gen Hospitality & Cafe Commerce Engine",
    description:
      "Techlifa Technologies architected and built Cafewala from the ground up—combining fluid 60fps micro-interactions, instant QR ordering, mobile-first layouts, and rock-solid payment processing.",
    capabilities: [
      "Interactive Visual Menu Experience",
      "Instant UPI & QR Contactless Flow",
      "Sub-second Load Times on 4G/5G",
      "Real-time Kitchen & Table Routing",
    ],
    techStack: [
      "Next.js 14",
      "React 19",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Razorpay / UPI",
      "Vercel Edge",
    ],
    architectureDetails: [
      {
        title: "60 FPS Ordering Experience",
        desc: "Ultra-optimized client state with zero layout shifts, dynamic modifiers, and instant cart updates.",
      },
      {
        title: "QR Table Routing & KDS",
        desc: "Scan-to-order logic routing dish tickets straight to kitchen displays without staff bottlenecks.",
      },
      {
        title: "Frictionless UPI Deep-Linking",
        desc: "One-tap payment via PhonePe, Google Pay, and Paytm directly in the browser without app installs.",
      },
    ],
    impactStats: [
      {
        stat: "3.4x",
        label: "Faster Turnaround",
        desc: "Reduced ordering and billing delays during peak weekend rushes.",
      },
      {
        stat: "99.98%",
        label: "Order Reliability",
        desc: "Rock-solid uptime across busy restaurant service windows.",
      },
      {
        stat: "+38%",
        label: "Add-on Upsells",
        desc: "High-resolution visual modifier cards drove larger basket sizes.",
      },
    ],
    ctaTitle: "Cafewala - Startup Web Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your work on Cafewala and want to build something similar.",
  },
];

export const mobileAppsData: MobileAppItem[] = [
  {
    id: "mits-sadhana",
    name: "MITS Sadhana App",
    roleTag: "Vedic Spiritual & AI Platform",
    headline: "24/7 AI Spiritual Guide & Puja Services",
    category: "Spiritual Tech & AI",
    storeUrl: "https://play.google.com/store/search?q=mits+sadhana&c=apps",
    rating: "4.9 ★",
    downloads: "10k+ Devotees",
    badgeText: "Live on Play Store",
    description:
      "Vedic sanctuary connecting devotees with certified Purohits, 24/7 intelligent scriptural guidance, and pure samagri kits.",
    features: [
      "24/7 AI Spiritual Guide for scripture & ritual queries",
      "Certified Pandit bookings for Havans & Griha Pravesh",
      "Doorstep pure Samagri kits with live dispatch tracking",
      "Daily personalized Sadhana routines & shlokas",
    ],
    techStack: ["React 19", "AI Model", "Node.js", "MongoDB", "Razorpay / UPI"],
  },
];
