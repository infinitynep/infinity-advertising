import type { ServiceItem, ClientItem, PortfolioProject, TestimonialItem, ArticleItem } from '../types';

export const COMPANY_INFO = {
  name: "Infinity Advertising Pvt. Ltd.",
  shortName: "Infinity Advertising",
  legalName: "Infinity Advertising Pvt. Ltd.",
  tagline: "An Odyssey of Creativity...",
  heroHeadline: "Creativity That Moves Brands Forward.",
  heroSubheadline: "We transform ideas into impactful brand experiences through strategic thinking, creative advertising and innovative communication.",
  address: "Blue Star Complex, 6th Floor (609), Tripureshwor, Kathmandu, Nepal",
  locationName: "Tripureshwor, Kathmandu",
  phone: "+977-1-5347277",
  altPhone: "+977-1-4247277",
  email: "infinity.nep@gmail.com",
  altEmail: "adv_infinity@yahoo.com",
  websiteUrl: "https://www.infinityadv.com.np",
  workingHours: "Sunday – Friday: 9:30 AM – 6:00 PM (Saturday: Closed)",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.8987449637657!2d85.31481527598576!3d27.691768376190785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1850c11234ad%3A0x67afb1fc8769c88c!2sInfinity%20Advertising%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1732613800000!5m2!1sen!2snp",
  googleMapsLink: "https://maps.app.goo.gl/cww8nFSZc7pE3bqFA",
};

export const SISTER_FACILITIES = [
  {
    name: "Dream Vision Studio",
    location: "Thamel, Kathmandu",
    specialty: "Audio-visual production, commercial photography, TVC studio setups and digital reel recording."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "brand-development",
    title: "Brand Development",
    tagline: "Strategic Brand Identity & Commercial Collateral",
    description: "We provide unique services in developing and identifying new brands, selling techniques used in maximizing revenues, packaging/bundling and brand communication elements.",
    iconName: "Compass",
    accentColor: "#0877B9",
    offerings: [
      "Brand Strategy & Positioning",
      "Brand Naming & Architecture",
      "Logo & Complete Brand Identity",
      "Slogan & Tagline Development",
      "Brand Communication Guidelines",
      "Brochures & Marketing Collateral",
      "Corporate Newsletters & Periodicals",
      "Sales Kits, Presentations & Pitch Decks"
    ],
    deliverables: [
      "Comprehensive Brand Identity Guidelines Book",
      "Vector Logo Suites (CMYK, RGB, Monochrome, App Icons)",
      "Print-ready Corporate Stationery & Business Kits",
      "Sales Enablement Collateral & Pitch Presentations",
      "Bilingual Brand Messaging (Nepali & English)"
    ],
    caseStudyHighlight: "Assisted premier educational and healthcare brands establish cohesive, authoritative brand presence across Nepal."
  },
  {
    id: "advertising-solutions",
    title: "Advertising Solutions",
    tagline: "Full-Spectrum 360° ATL, BTL & Digital Campaigns",
    description: "At Infinity, advertising is considered the main vehicle that carries our sales driven concepts to the target audience. We deliver value to our clients with our original strategic and creative sales thinking, backed up by creative design and technical excellence.",
    iconName: "Megaphone",
    accentColor: "#08A9E0",
    offerings: [
      "Strategic Advertising Campaigns (ATL & BTL)",
      "Print Advertising (Daily National Newspapers & Magazines)",
      "Radio Jingles & Radio Commercial Spots",
      "Television Commercials (TVCs & Storyboarding)",
      "Digital & Social Media Advertising",
      "Hoardings, Billboards & Pole Banners",
      "Point-of-Purchase (POP) & Retail Branding Materials",
      "Commercial Photography & Cinematic Videography"
    ],
    deliverables: [
      "Media Planning & Direct Placement across Leading Media Houses",
      "Creative Concepts, Scriptwriting & Professional Voiceover Jingles",
      "High-Impact Out-of-Home (OOH) Hoarding Designs & Fabrication",
      "Meta Ads, YouTube Campaigns & Targeted Digital Content",
      "Point-of-Sale Merchandising & Retail Kiosks"
    ],
    caseStudyHighlight: "Nationwide multimedia rollouts for institutional telecommunication campaigns and FMCG commercial launches."
  },
  {
    id: "event-management",
    title: "Event Management",
    tagline: "End-to-End Creative Planning, Coordination & Promotion",
    description: "Delivering holistic event management solutions tailored to business objectives. We blend creative planning, seamless on-ground coordination, and targeted advertising & promotional support to maximize audience engagement.",
    iconName: "CalendarCheck",
    accentColor: "#29292D",
    offerings: [
      "Event Management Solutions",
      "Creative Planning & Coordination",
      "Advertising & Promotional Support for Events",
      "Stage Design & Experiential Brand Spaces",
      "Press Briefings & PR Amplification",
      "Post-Event Impact Reporting & Media Coverage"
    ],
    deliverables: [
      "Concept Development & Thematic Event Identity",
      "Signage, Entrance Gates, Backdrops & Stage Fabrication",
      "Event Collateral (Delegate Kits, Badges, Certificates)",
      "Multi-channel Promotional Campaign Pre- & Post-Event",
      "On-site Audio-Visual Recording & Live Stream Feeds"
    ],
    caseStudyHighlight: "Turnkey coordination for corporate meets, national sports leagues, and institutional convocations."
  }
];

export const CLIENTS: ClientItem[] = [
  { id: 1, name: "Nepal Telecom", category: "Telecom & Tech", highlight: "National Telecommunications Provider" },
  { id: 2, name: "Presidential Graduate School", category: "Education", highlight: "Premier Business & Management School" },
  { id: 3, name: "Oxford International Pvt. Ltd.", category: "Education", highlight: "International Education & Abroad Studies" },
  { id: 4, name: "Oxford Education Pvt. Ltd.", category: "Education", highlight: "Education & Career Advisory" },
  { id: 5, name: "Fortuna Health Care", category: "Healthcare & Pharma", highlight: "Pharmaceutical Distribution & Healthcare" },
  { id: 6, name: "TSN Corporation", category: "Corporate", highlight: "Commercial Trading & Business Network" },
  { id: 7, name: "3 Sisters Adventure Trekking Pvt. Ltd.", category: "Tourism & Hospitality", highlight: "Pioneering Female Trekking Guides in the Himalayas" },
  { id: 8, name: "Empowering Women of Nepal", category: "Tourism & Hospitality", highlight: "Social Enterprise & Community Development" },
  { id: 9, name: "Borderlands Resort Pvt. Ltd.", category: "Tourism & Hospitality", highlight: "Premier Adventure Resort & Leadership Center" },
  { id: 10, name: "Ultimate Descents Nepal", category: "Tourism & Hospitality", highlight: "Award-winning White Water Rafting & Kayaking" },
  { id: 11, name: "Nature-Treks.com", category: "Tourism & Hospitality", highlight: "Eco Trekking & Himalayan Expeditions" },
  { id: 12, name: "Sunkoshi Beach Camp", category: "Tourism & Hospitality", highlight: "River Beach Resort & Wilderness Tourism" },
  { id: 13, name: "Nepal Coffee Producers Association", category: "Coffee & Agriculture", highlight: "National Apex Body for Organic Himalayan Coffee" },
  { id: 14, name: "Multi Care Surgical Pvt. Ltd.", category: "Healthcare & Pharma", highlight: "Medical Equipment & Surgical Supplies" },
  { id: 15, name: "Blue Ocean Health Care", category: "Healthcare & Pharma", highlight: "Medical Services & Healthcare Solutions" },
  { id: 16, name: "Global Link Technology", category: "Telecom & Tech", highlight: "IT Infrastructure & Technology Services" },
  { id: 17, name: "Medibulls Pharma", category: "Healthcare & Pharma", highlight: "Pharmaceutical Formulations & Marketing" },
  { id: 18, name: "Planet Infosys Pvt. Ltd.", category: "Telecom & Tech", highlight: "Software Solutions & Systems Integration" },
  { id: 19, name: "Himalayan Coffee Trading", category: "Coffee & Agriculture", highlight: "Specialty Roasted Beans & Commercial Espresso Systems" },
  { id: 20, name: "DreamNext Education Foundation", category: "Education", highlight: "Educational Foundation & Academic Pathways" },
  { id: 21, name: "Mount Everest Organic Coffee", category: "Coffee & Agriculture", highlight: "Export-Grade Himalayan Organic Coffee" },
  { id: 22, name: "Mustang Coffee", category: "Coffee & Agriculture", highlight: "High-Altitude Artisan Coffee Brand" },
  { id: 23, name: "Famous Home Steel & Appliances", category: "Manufacturing & Trade", highlight: "Home Appliances & Stainless Steel Products" },
  { id: 24, name: "Human Kind Health Care", category: "Healthcare & Pharma", highlight: "Community Health & Clinical Care" }
];

export const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    title: "Measurable Results",
    description: "Every campaign is engineered with clear performance indicators. We focus on tangible business outcomes, customer acquisition, and market brand uplift rather than abstract metrics."
  },
  {
    number: "02",
    title: "Sustainable & Profitable Growth",
    description: "We partner with businesses to build long-term equity. Our creative solutions build customer trust and drive sustainable repeat patronage."
  },
  {
    number: "03",
    title: "Optimum Return on Investment",
    description: "Our philosophy is to apply our services where we can deliver the highest ROI for our clients, ensuring prudent media deployment and maximum market reach."
  },
  {
    number: "04",
    title: "Deep Business Understanding",
    description: "The most effective advertising solutions stem from a rigorous understanding of our clients' business model, target audience behavior, and competitive landscape."
  },
  {
    number: "05",
    title: "Sales-Driven Creative Execution",
    description: "Creativity without commercial purpose is merely decoration. At Infinity, creativity is the powerful engine that propels sellable concepts into customer action."
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    name: "LISTEN",
    title: "Discovery & Objective Mapping",
    description: "We begin by looking closely at your objectives, understanding what you are trying to achieve, studying customer demographics, and evaluating your competitive positioning.",
    icon: "Ear"
  },
  {
    step: "02",
    name: "THINK",
    title: "Strategy & Creative Conception",
    description: "Our multidisciplinary strategists devise an actionable blueprint—formulating the core value proposition, key messaging hooks, and optimal media mix.",
    icon: "Lightbulb"
  },
  {
    step: "03",
    name: "SOLVE",
    title: "Design & Multichannel Formulation",
    description: "Our in-house creative studio crafts the visual identity, copywriting, scriptwriting, and promotional collateral engineered specifically to address the business challenge.",
    icon: "Cpu"
  },
  {
    step: "04",
    name: "EXECUTE",
    title: "Technical Production & Quality Craft",
    description: "Our in-house production units, creative designers, and audio-visual studios bring concepts to reality with rigorous quality management and high fidelity standards.",
    icon: "Layers"
  },
  {
    step: "05",
    name: "LAUNCH",
    title: "Strategic Rollout & Impact Delivery",
    description: "We deploy the campaign across print, broadcast, digital, OOH, and on-ground channels, continuously monitoring performance to deliver the desired commercial outcome.",
    icon: "Rocket"
  }
];

export const PEOPLE_VALUES = [
  {
    title: "Creative Thinkers",
    description: "Inquisitive, original minds who challenge convention to discover unexpected storytelling angles that elevate brands.",
    icon: "Sparkles"
  },
  {
    title: "Professional & Punctual Service",
    description: "Strict adherence to production milestones and publishing deadlines. We respect our clients' time and commercial schedules.",
    icon: "Clock"
  },
  {
    title: "Friendly & Transparent Communication",
    description: "Collaborative, consultative relationships where clients are partners at every step, with clear updates and straightforward advice.",
    icon: "Smile"
  },
  {
    title: "Deep Understanding of Local Markets",
    description: "Grounded cultural empathy across Kathmandu and Nepal's provinces, crafting messages that resonate authentically with local consumers.",
    icon: "MapPin"
  },
  {
    title: "Fresh Thinking Combined with Experience",
    description: "Balancing contemporary global advertising aesthetics with years of seasoned execution know-how in the Nepali media ecosystem.",
    icon: "Award"
  },
  {
    title: "Unwavering Commitment to Client Results",
    description: "We measure our ultimate success strictly by the commercial growth, brand recognition, and milestones achieved by our partner organizations.",
    icon: "CheckCircle2"
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "project-13",
    title: "Nepal Telecom Festive Offer — 30 Mbps NT Fiber Internet",
    client: "Nepal Telecom (Tech)",
    category: "Digital Campaigns",
    image: "/assets/portfolio/nepal-telecom-festive-offer.jpg",
    summary: "Good news! 🎉 Considering your demand, Nepal Telecom's 30 Mbps NT Fiber Internet offer period has been extended.",
    challenge: "Communicating the extended annual fiber internet festive promotion clearly across diverse digital and social platforms.",
    solution: "Vibrant festive campaign creative highlighting the 30 Mbps Fiber Internet annual offer with relatable Nepali cultural illustration and bilingual callouts.",
    deliverables: ["Digital Promotional Creative", "Social Media Campaign", "Bilingual Offer Visual"],
    year: "2056",
    isDemo: false
  },
  {
    id: "project-1",
    title: "Nepal Telecom — Namaste Prepaid SIM Print Campaign",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/1.jpg",
    additionalImages: ["/assets/portfolio/5.jpg"],
    summary: "Youth-centric print and campaign communication highlighting accessible Namaste Prepaid SIM connectivity across Nepal.",
    challenge: "Framing telecom accessibility with uplifting visual energy and clear tariff messaging for everyday consumers.",
    solution: "Clean sky-toned visual composition paired with bold typographic pricing callout and unified Nepal Telecom brand framing.",
    deliverables: ["Newspaper Print Creative", "Campaign Key Visual", "Promotional Layout"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-2",
    title: "Nepal Telecom — New Year 2068 Greetings Creative",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/2.jpg",
    summary: "Festive Nepali New Year institutional greeting layout crafted for print and public communication.",
    challenge: "Expressing seasonal goodwill with clean celebratory typography aligned to corporate identity.",
    solution: "Deep navy atmosphere accented by sculptural 3D numerals and minimalist institutional sign-off.",
    deliverables: ["Festive Print Advertisement", "Greeting Artwork"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-3",
    title: "Nepal Telecom — Amazing 100 Student Offer Print",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/3.jpg",
    additionalImages: ["/assets/portfolio/6.jpg"],
    summary: "Targeted regional campaign print layout announcing the Namaste SIM Rs. 100 student offer across Bagmati and Gandaki.",
    challenge: "Presenting regional sale-center schedules clearly while keeping the visual energetic and student-friendly.",
    solution: "Structured dual-zone location table anchored beneath bold conversational display typography.",
    deliverables: ["Regional Print Creative", "Information Grid Layout"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-4",
    title: "Nepal Telecom — Recharge Card Bill Payment Campaign",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/4.jpg",
    summary: "Consumer awareness campaign introducing convenient GSM post-paid, landline, and ADSL bill payment via recharge cards.",
    challenge: "Explaining a multi-service utility feature clearly to encourage adoption over in-person queues.",
    solution: "High-contrast headline contrasting queue frustration with an approachable portrait visual and step-by-step callout.",
    deliverables: ["Consumer Education Print Ad", "Promotional Layout"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-5",
    title: "Nepal Telecom — Nationwide Reach Print Campaign",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/5.jpg",
    summary: "Nepali-language campaign spotlighting mobile connectivity reaching everyday citizens across urban and local communities.",
    challenge: "Translating broad network accessibility into an authentic, relatable everyday street scene.",
    solution: "Documentary-inspired Kathmandu street visual paired with crisp bilingual pricing breakdown.",
    deliverables: ["National Newspaper Advertisement", "Key Visual Adaptation"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-6",
    title: "Demo Placeholder — Brand Identity & Editorial Systems",
    client: "Demonstration Placeholder",
    category: "Branding",
    image: "/assets/editorial/about-editorial.jpg",
    summary: "Unpublished demonstration layout representing Infinity's brand naming, visual identity systems, brochures, and sales kit capabilities.",
    challenge: "Placeholder structure ready to be replaced with verified client brand identity guidelines and collateral photography.",
    solution: "Modular Swiss-grid brand documentation system demonstrating typography, color tokens, and stationery applications.",
    deliverables: ["Brand Identity System (Demo)", "Brochure & Collateral Layout (Demo)", "Presentation Kit (Demo)"],
    year: "Demo Placeholder",
    isDemo: true
  },
  {
    id: "project-7",
    title: "Nepal Telecom — Nepal Police Club Sponsorship Campaign",
    client: "Nepal Telecom",
    category: "Event Management",
    image: "/assets/portfolio/13.jpg",
    summary: "Sports sponsorship print campaign honoring Nepal Police Club's competitive spirit and team partnership.",
    challenge: "Uniting a full squad portrait with stadium floodlight drama and clean institutional tribute copy.",
    solution: "Wide-format stadium key visual balancing athletic presence with clean editorial framing.",
    deliverables: ["Sports Sponsorship Key Visual", "Print & Event Tribute Creative"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-8",
    title: "Demo Placeholder — Commercial Studio Photography",
    client: "Demonstration Placeholder",
    category: "Photography",
    image: "/assets/editorial/story-production.jpg",
    summary: "Unpublished demonstration showcase representing Infinity's commercial product styling and studio photography capability.",
    challenge: "Placeholder entry structured for future verified commercial shoot portfolios.",
    solution: "Controlled daylight and softbox tabletop production setup illustrating studio fidelity.",
    deliverables: ["Commercial Photography Suite (Demo)", "Retouched Campaign Imagery (Demo)"],
    year: "Demo Placeholder",
    isDemo: true
  },
  {
    id: "project-9",
    title: "Demo Placeholder — TV Commercial & Audio Jingle Production",
    client: "Demonstration Placeholder",
    category: "Videography",
    image: "/assets/editorial/people-studio.jpg",
    summary: "Unpublished demonstration placeholder representing broadcast television commercials, radio jingles, and storyboard production.",
    challenge: "Placeholder entry ready for upcoming TVC reels and broadcast campaign case studies.",
    solution: "Integrated pre-production storyboarding, studio audio engineering, and multi-format broadcast delivery.",
    deliverables: ["TVC Storyboard & Production (Demo)", "Radio Spot & Jingle (Demo)"],
    year: "Demo Placeholder",
    isDemo: true
  },
  {
    id: "project-10",
    title: "Nepal Telecom — 7th Anniversary Bonus Recharge Print",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/6.jpg",
    summary: "Anniversary promotional print creative featuring tiered Namaste and CDMA recharge bonus matrices.",
    challenge: "Turning a structured tariff bonus table into an inviting, celebratory visual centerpiece.",
    solution: "Crafted a custom photographic gift bouquet visual paired with a clear tabular bonus breakdown.",
    deliverables: ["Anniversary Print Advertisement", "Promotional Table Layout"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-11",
    title: "NIEC — Exam Preparation Print Campaign",
    client: "NIEC (Archive Campaign)",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/11.jpg",
    summary: "Horizontal press campaign promoting IELTS, TOEFL, SAT, GRE, and GMAT coaching for +2 graduates.",
    challenge: "Structuring multi-city branch details and facility lists into a single clear newspaper layout.",
    solution: "Thematic sports metaphor paired with a structured two-column facilities breakdown.",
    deliverables: ["Press Campaign Creative", "Institutional Facility Layout"],
    year: "Archive Print",
    isDemo: false
  },
  {
    id: "project-12",
    title: "Nepal Telecom — FnF Service Print Campaign",
    client: "Nepal Telecom",
    category: "Advertising Campaigns",
    image: "/assets/portfolio/12.jpg",
    summary: "Consumer campaign introducing Nepal Telecom's Friends & Family (FnF) discounted call tariff service.",
    challenge: "Highlighting three-number registration mechanics while keeping emotional family warmth front and center.",
    solution: "Tri-frame family tabletop composition paired with clear SMS registration instructions.",
    deliverables: ["National Press Advertisement", "Consumer Activation Visual"],
    year: "Archive Print",
    isDemo: false
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote: "Infinity Advertising demonstrated an acute understanding of our institutional communication standards. Their strategic media placement and high-fidelity print collateral helped us communicate key updates with tremendous clarity and public reach across Nepal.",
    clientName: "Institutional Communications Lead",
    role: "Media & Public Relations Division",
    organization: "Telecommunications Sector Partner",
    projectType: "Nationwide ATL & OOH Campaign",
    isPlaceholder: true
  },
  {
    id: "t-2",
    quote: "The brand identity guidelines and comprehensive prospectus designed by Infinity gave our educational programs the professional gravitas we needed. Their team is exceptionally punctual, reliable, and respectful of academic publication cycles.",
    clientName: "Head of Marketing & Admissions",
    role: "Admissions Directorate",
    organization: "Higher Education & Graduate School Partner",
    projectType: "Brand Identity & Enrollment Collateral",
    isPlaceholder: true
  },
  {
    id: "t-3",
    quote: "In the healthcare sector, regulatory compliance and visual dignity are critical. Infinity produced product brochures, clinical presentation folders, and packaging mockups that resonated immediately with both doctors and medical distributors.",
    clientName: "Managing Director",
    role: "Executive Management",
    organization: "Healthcare & Pharmaceuticals Group",
    projectType: "Product Literature & Packaging Solutions",
    isPlaceholder: true
  },
  {
    id: "t-4",
    quote: "Infinity’s creative flair captured the raw spirit of Himalayan adventure. Their team understands the local nuances while delivering aesthetics that appeal directly to our international trekking and river expedition clients.",
    clientName: "Operations Director",
    role: "Adventure & Hospitality Management",
    organization: "Eco Tourism & Adventure Travel Partner",
    projectType: "Campaign Creatives & Photography",
    isPlaceholder: true
  }
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "art-1",
    title: "Building Distinctive Brand Identities in Competitive Markets",
    slug: "building-unforgettable-brand-identities-nepal",
    category: "Branding",
    summary: "Sample editorial note exploring how strategic naming, clear visual identity systems, and cohesive marketing collateral build lasting recognition.",
    content: [
      "Note: This is a sample editorial essay prepared as replace-ready starter content for the Infinity Insights section.",
      "Across competitive industries, a recognizable visual mark is only the beginning of an effective brand. Clear brand development aligns strategy, naming, slogans, typography, and everyday communication collateral into one cohesive system.",
      "When brochures, sales kits, presentations, and campaign visuals speak with a single voice, organizations communicate clarity and dependability from the very first impression."
    ],
    author: "Sample Perspective",
    publishDate: "Sample Editorial",
    readTime: "3 min read",
    tags: ["Branding", "Brand Strategy", "Identity Design"],
    image: "/assets/editorial/about-editorial.jpg",
    featured: true,
    isSample: true
  },
  {
    id: "art-2",
    title: "Connecting ATL, Print, Broadcast, Digital & BTL Campaigns",
    slug: "synergy-atl-digital-advertising-nepal",
    category: "Advertising",
    summary: "Sample editorial note on integrating newspaper print, TVCs, radio spots, hoardings, and digital channels around one core creative idea.",
    content: [
      "Note: This is a sample editorial essay prepared as replace-ready starter content for the Infinity Insights section.",
      "Integrated advertising works best when print advertisements, radio jingles, television commercials, outdoor hoardings, and digital social media reinforce the same memorable proposition.",
      "Combining broad public visibility with direct digital communication helps campaigns build steady recall while supporting measurable business objectives."
    ],
    author: "Sample Perspective",
    publishDate: "Sample Editorial",
    readTime: "3 min read",
    tags: ["Advertising Solutions", "ATL & BTL", "Integrated Campaigns"],
    image: "/assets/editorial/hero-studio.jpg",
    featured: false,
    isSample: true
  },
  {
    id: "art-3",
    title: "Planning Creative Event Experiences & Promotional Support",
    slug: "experiential-event-management-consumer-engagement",
    category: "Event Management",
    summary: "Sample editorial note examining how thoughtful coordination and promotional support align live events with broader brand goals.",
    content: [
      "Note: This is a sample editorial essay prepared as replace-ready starter content for the Infinity Insights section.",
      "Successful event management depends on disciplined preparation—connecting creative planning, spatial branding, and promotional communication before, during, and after the gathering.",
      "When on-ground execution and advertising support operate under one plan, events become cohesive brand moments."
    ],
    author: "Sample Perspective",
    publishDate: "Sample Editorial",
    readTime: "3 min read",
    tags: ["Event Management", "Creative Planning", "Promotional Support"],
    image: "/assets/editorial/people-studio.jpg",
    featured: false,
    isSample: true
  },
  {
    id: "art-4",
    title: "Sales-Driven Creative Strategy & Return on Investment",
    slug: "power-of-sales-driven-creative-strategy",
    category: "Creative Thinking",
    summary: "Sample editorial note reflecting Infinity's core philosophy: creativity grounded in understanding the client's business and measurable growth.",
    content: [
      "Note: This is a sample editorial essay prepared as replace-ready starter content for the Infinity Insights section.",
      "Creative ideas achieve their full potential when they begin with an honest understanding of a client's business, audience, and commercial objectives.",
      "Every visual, headline, and media choice should contribute toward meaningful brand recognition, customer trust, and optimum return on investment."
    ],
    author: "Sample Perspective",
    publishDate: "Sample Editorial",
    readTime: "3 min read",
    tags: ["Creative Thinking", "Strategy", "ROI"],
    image: "/assets/editorial/story-production.jpg",
    featured: false,
    isSample: true
  },
  {
    id: "art-5",
    title: "Craft in Commercial Photography & Videography",
    slug: "visual-storytelling-commercial-production-nepal",
    category: "Industry Insights",
    summary: "Sample editorial note on why visual clarity, lighting craft, and storytelling elevation matter in modern advertising production.",
    content: [
      "Note: This is a sample editorial essay prepared as replace-ready starter content for the Infinity Insights section.",
      "Visual craft shapes first impressions in fractions of a second. Intentional lighting, art direction, and thoughtful framing turn ordinary product shots and commercials into distinctive brand assets.",
      "Paired with clear creative direction, commercial photography and videography give campaigns lasting visual authority across print and digital media."
    ],
    author: "Sample Perspective",
    publishDate: "Sample Editorial",
    readTime: "3 min read",
    tags: ["Photography", "Videography", "Production Craft"],
    image: "/assets/portfolio/nepal-telecom-festive-offer.jpg",
    featured: false,
    isSample: true
  }
];
