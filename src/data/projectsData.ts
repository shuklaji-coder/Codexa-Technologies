export interface ProjectData {
  id: "chaloji" | "mits-sadhana" | "cafewala";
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
    id: "chaloji",
    name: "ChaloJi Mobility",
    shortName: "ChaloJi",
    category: "Mobility & Dual Apps",
    pillBadge: "Live Web & 2 Apps",
    tagline: "Zero-Surge Cab Booking & Live GPS Mobility Ecosystem",
    subHeader:
      "An urban mobility and cab booking ecosystem with real-time GPS tracking, dual Android apps for riders and driver partners, zero surge pricing, and instant dispatch.",
    videoSrc: "/chaloji-demo.mp4",
    browserUrl: "https://chalojii.in",
    liveUrl: "https://chalojii.in/",
    statusBadge: "LIVE IN PRODUCTION",
    clientBadge: "ChaloJi Mobility",
    headline: "Next-Gen Cab Booking & Smart Mobility Ecosystem",
    description:
      "Techlifa Technologies engineered ChaloJi from the ground up—powering an end-to-end multi-tier mobility platform with dual Android apps (Rider + Driver Partner), real-time GPS tracking, zero surge pricing algorithms, and outstation & fleet bookings.",
    capabilities: [
      "Dual Mobile Apps (Rider App & Driver Partner App)",
      "Real-time GPS Tracking & Instant Dispatch Engine",
      "Zero-Surge Transparent Pricing Engine",
      "Outstation, Airport & Fleet Booking",
    ],
    techStack: [
      "Next.js 14",
      "React Native",
      "Android SDK",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "Google Maps API",
      "Razorpay / UPI",
    ],
    architectureDetails: [
      {
        title: "Dual Native Android Ecosystem",
        desc: "Engineered separate Rider and Driver Partner applications with background geolocation and low-latency socket pings.",
      },
      {
        title: "Dynamic Fair-Price Algorithm",
        desc: "Custom zero-surge calculation engine ensuring fair earnings for drivers and transparent flat rates for passengers.",
      },
      {
        title: "Real-Time Telemetry & Dispatch",
        desc: "Sub-2-second automated nearest-driver assignment with live vehicle position rendering on interactive maps.",
      },
    ],
    impactStats: [
      {
        stat: "1,420+",
        label: "5-Star Reviews",
        desc: "Consistently rated 4.9/5 by daily commuters and outstation riders.",
      },
      {
        stat: "0% Surge",
        label: "Fair Pricing",
        desc: "Eliminated arbitrary surge charges, winning strong consumer trust.",
      },
      {
        stat: "100%",
        label: "UPI Payouts",
        desc: "Instant automated daily settlement cycle directly to driver accounts.",
      },
    ],
    appLinks: [
      {
        label: "ChaloJi User App",
        url: "https://play.google.com/store/apps/details?id=com.rohan3543.chaloji",
        badge: "Play Store • Rider",
      },
      {
        label: "ChaloJi Driver App",
        url: "https://play.google.com/store/apps/details?id=com.chaloji.driver",
        badge: "Play Store • Driver",
      },
    ],
    ctaTitle: "ChaloJi - Smart Cab & Mobility Platform",
    whatsappMessage:
      "Hello Techlifa Technologies, I saw your live work on ChaloJi (https://chalojii.in) and want to build a ride-booking or mobility platform.",
  },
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
    id: "chaloji-user",
    name: "ChaloJi User App",
    roleTag: "Passenger & Rider App",
    headline: "Zero-Surge Cab Booking & Live GPS",
    category: "Travel & Daily Mobility",
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.rohan3543.chaloji&pcampaignid=web_share",
    packageId: "com.rohan3543.chaloji",
    rating: "4.9 ★",
    downloads: "1,420+ Rides",
    badgeText: "Play Store Verified",
    description:
      "Engineered for instant, zero-surge city cabs, outstation rides, bike taxis, and fleet bookings with live ETA tracking.",
    features: [
      "Zero surge pricing algorithm with flat transparent fares",
      "Real-time vehicle GPS tracking & live driver ETA",
      "Instant UPI one-tap checkout & digital receipts",
      "Verified drivers, SOS safety & 24/7 support",
    ],
    techStack: ["React Native", "Android SDK", "Maps API", "Socket.io", "Razorpay"],
  },
  {
    id: "chaloji-driver",
    name: "ChaloJi Driver App",
    roleTag: "Driver Partner & Fleet App",
    headline: "Real-Time Trip Radar & Daily Payouts",
    category: "Logistics & Fleet Partner",
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.chaloji.driver&pcampaignid=web_share",
    packageId: "com.chaloji.driver",
    rating: "Partner App",
    downloads: "Active Fleet",
    badgeText: "Partner Ecosystem",
    description:
      "Complete driver operating system powering incoming trip dispatch, shortest-path routing, and automated bank settlements.",
    features: [
      "Sub-2-second automated nearest ride assignment",
      "Turn-by-turn navigation straight to customer pickup",
      "Automated daily UPI payouts directly to driver bank",
      "Digital KYC, license & vehicle verification",
    ],
    techStack: ["Android Native", "Geolocation", "WebSockets", "Node.js", "UPI Autopay"],
  },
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
