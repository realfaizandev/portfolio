import aetherStudioImg from '../assets/images/aether-studio.jpg'
import kinetixOsImg from '../assets/images/kinetix-os.jpg'
import luminaLabsImg from '../assets/images/lumina-labs.jpg'
import monolithJournalImg from '../assets/images/monolith-journal.jpg'
import solsticeAudioImg from '../assets/images/solstice-audio.jpg'
import veloceMobilityImg from '../assets/images/veloce-mobility.jpg'

export const PROJECT_CATEGORIES = [
  'All',
  'Creative Dev',
  'Product & UI/UX',
  'Editorial Web',
  'Brand & Motion',
]

export const PROJECTS = [
  {
    id: '01',
    slug: 'aether-studio',
    title: 'Aether Studio',
    subtitle: 'Spatial Architecture Flagship & Interactive Monograph',
    category: 'Creative Dev',
    year: '2026',
    client: 'Aether Architects Zurich',
    role: 'Art Direction, UI Design & Creative Dev',
    timeline: '8 Weeks',
    featured: true,
    image: aetherStudioImg,
    imageAlt: 'Minimalist brutalist architectural concrete pavilion interior with warm diagonal sunlight and still dark reflection pool',
    summary:
      'An editorial portfolio and spatial archive for a Swiss brutalist architecture practice, pairing choreographed GSAP scroll pacing with whisper-quiet typography.',
    tags: ['React', 'GSAP ScrollTrigger', 'Tailwind CSS', 'Framer Motion', 'Editorial UI'],
    metrics: [
      { value: '+148%', label: 'Inbound commissions' },
      { value: '0.7s', label: 'First contentful paint' },
      { value: '99/100', label: 'Lighthouse score' },
    ],
    liveUrl: 'https://example.com/aether-studio',
    repoUrl: 'https://github.com/',
    overview:
      'Aether Architects needed a digital presence that felt as deliberate as their monolithic concrete structures. Traditional agency templates felt cramped and disconnected from the calm rhythm of physical architectural spaces.',
    challenge:
      'Balancing ultra-high-resolution architectural photography with instant mobile responsiveness and fluid scroll choreography — without introducing layout shift or heavy client bundles.',
    approach:
      'We established a strict Swiss 12-column editorial grid anchored by Instrument Serif headlines and generous negative space. Using GSAP ScrollTrigger for subtle image parallax and masked title reveals, every project reads like turning pages in a fine monograph.',
    highlights: [
      {
        title: 'Choreographed Reading Rhythm',
        description:
          'Custom scroll-linked image framing reveals full-bleed architectural photography progressively without hijacking native browser scrolling.',
      },
      {
        title: 'Adaptive Dual-Surface Palette',
        description:
          'Seamless transition between gallery daylight and evening studio contrast while keeping photography colors optically accurate.',
      },
      {
        title: 'Mobile-First Exhibition Index',
        description:
          'Filterable archive rebuilt from the ground up for single-thumb exploration with touch-calibrated gestures and instant route transitions.',
      },
    ],
    deliverables: ['Visual Direction', 'Responsive Design System', 'GSAP Motion System', 'Production React Build'],
  },
  {
    id: '02',
    slug: 'kinetix-os',
    title: 'Kinetix OS',
    subtitle: 'Spatial Workspace & Multi-Brand Design System',
    category: 'Product & UI/UX',
    year: '2026',
    client: 'Kinetix Labs',
    role: 'Lead Product Designer & Frontend Architect',
    timeline: '12 Weeks',
    featured: true,
    image: kinetixOsImg,
    imageAlt: 'Floating matte-black minimalist computer display showing a crisp Swiss-grid monochrome productivity interface',
    summary:
      'A keyboard-first productivity interface and 90+ component React design system engineered for high-density workflows with calm visual restraint.',
    tags: ['Design System', 'UI/UX', 'React', 'Tailwind CSS', 'Accessibility'],
    metrics: [
      { value: '94', label: 'Accessible primitives' },
      { value: '-42%', label: 'UI build velocity' },
      { value: '4.9/5', label: 'User ergonomics score' },
    ],
    liveUrl: 'https://example.com/kinetix-os',
    repoUrl: 'https://github.com/',
    overview:
      'Kinetix OS unifies project planning, analytics, and team documentation into one distraction-free spatial canvas designed for engineering and design leadership teams.',
    challenge:
      'Power-user software often collapses into cluttered toolbars and inconsistent spacing. Kinetix needed dense telemetry and command workflows that remained calm on both 13-inch laptops and ultrawide monitors.',
    approach:
      'We built a token-driven semantic surface hierarchy using hairline borders instead of heavy drop shadows, paired with keyboard command palettes and subtle Framer Motion state transitions.',
    highlights: [
      {
        title: 'Semantic Token Architecture',
        description:
          'Four-layer surface depth tokens and optical contrast ramps ensure WCAG AA+ compliance across both Obsidian Dark and Paper Light themes.',
      },
      {
        title: 'Zero-Jank Data Panels',
        description:
          'Virtualized list views and GPU-composited layout animations keep 60fps interaction even with thousands of live workspace records.',
      },
      {
        title: 'Unified Component Documentation',
        description:
          'Interactive documentation hub pairing live React props, spacing specs, and keyboard accessibility tests for engineering teams.',
      },
    ],
    deliverables: ['Product UI/UX', 'Tokenized Design System', 'React Component Library', 'Interaction Specs'],
  },
  {
    id: '03',
    slug: 'solstice-audio',
    title: 'Solstice Audio',
    subtitle: 'Tactile Flagship E-Commerce & Acoustic Showcase',
    category: 'Brand & Motion',
    year: '2025',
    client: 'Solstice Acoustics Copenhagen',
    role: 'Creative Direction & Motion Engineering',
    timeline: '10 Weeks',
    featured: true,
    image: solsticeAudioImg,
    imageAlt: 'Sculptural brushed anodized aluminum and matte black audiophile headphones resting on dark slate stone',
    summary:
      'A tactile hardware launch experience for Danish reference headphones, combining chiaroscuro product staging with interactive acoustic storytelling.',
    tags: ['Creative Dev', 'GSAP', 'Framer Motion', 'E-Commerce UX', 'Art Direction'],
    metrics: [
      { value: '+64%', label: 'Pre-order conversion' },
      { value: '3m 40s', label: 'Avg. session depth' },
      { value: '60fps', label: 'Scroll motion budget' },
    ],
    liveUrl: 'https://example.com/solstice-audio',
    repoUrl: 'https://github.com/',
    overview:
      'Launching a flagship pair of industrial-grade headphones required a storefront that communicated physical craftsmanship — brushed anodized aluminum, acoustic leather, and acoustic precision — through the browser.',
    challenge:
      'Standard e-commerce product grids flatten high-craft hardware into generic cards. Solstice needed an editorial story flow that smoothly transitioned into a frictionless checkout.',
    approach:
      'We paired sculptural product framing with interactive frequency-response visualizers and micro-tactile magnetic controls, keeping the mobile purchase path within two effortless taps.',
    highlights: [
      {
        title: 'Interactive Acoustic Stage',
        description:
          'Scroll-driven engineering breakdown highlighting driver geometry, acoustic chamber resonance, and material finishes with zero video bloat.',
      },
      {
        title: 'Frictionless Mobile Configurator',
        description:
          'Thumb-friendly finish switcher and sticky summary bar tailored specifically for small viewports without cluttering product imagery.',
      },
      {
        title: 'Restrained Luxury Micro-Motion',
        description:
          'Weighted cubic-bezier easing curves modeled after physical rotary dials and mechanical detents.',
      },
    ],
    deliverables: ['Flagship Storefront UI', 'Motion Language', 'Interactive Configurator', 'Frontend Architecture'],
  },
  {
    id: '04',
    slug: 'monolith-journal',
    title: 'Monolith Journal',
    subtitle: 'Independent Editorial Publishing & Reading Platform',
    category: 'Editorial Web',
    year: '2025',
    client: 'Monolith Press',
    role: 'Editorial UI Designer & Frontend Developer',
    timeline: '6 Weeks',
    featured: true,
    image: monolithJournalImg,
    imageAlt: 'Overhead studio photograph of a matte-black tablet displaying a Swiss editorial magazine grid beside a linen hardcover book',
    summary:
      'A typographically obsessed digital journal for architecture and industrial design essays, featuring distraction-free reading modes and curated issue archives.',
    tags: ['Editorial Web', 'Typography', 'React Router', 'Tailwind CSS', 'SEO'],
    metrics: [
      { value: '2.8x', label: 'Article completion rate' },
      { value: '100', label: 'Accessibility score' },
      { value: '48K', label: 'Monthly readers' },
    ],
    liveUrl: 'https://example.com/monolith-journal',
    repoUrl: 'https://github.com/',
    overview:
      'Monolith Press wanted its digital edition to feel as treasured as its quarterly linen-bound print issues — prioritizing long-form legibility, calibrated measure, and calm visual cadence.',
    challenge:
      'Designing a flexible layout engine that lets editors pair photography, pull quotes, and footnotes dynamically without breaking vertical rhythm across phone, tablet, and desktop screens.',
    approach:
      'We engineered a modular editorial block system with fluid clamp() typography scales in Instrument Serif and Google Sans, live reading progress indicators, and instant dark/paper theme switching.',
    highlights: [
      {
        title: 'Print-Grade Typographic Scale',
        description:
          'Precision optical line-heights (1.65 body / 1.05 display) and balanced 65ch reading columns that eliminate eye strain on long essays.',
      },
      {
        title: 'Instant Issue Filtering & Search',
        description:
          'Client-side indexed archive with animated category tabs and keyboard-navigable essay previews.',
      },
      {
        title: 'Semantic SEO & Open Graph',
        description:
          'Clean semantic landmarks, structured headings, and lightweight code-split bundles for instant discovery and social sharing.',
      },
    ],
    deliverables: ['Editorial Grid System', 'Themeable Reader Mode', 'Archive Interface', 'Performance Audit'],
  },
  {
    id: '05',
    slug: 'veloce-mobility',
    title: 'Veloce Mobility',
    subtitle: 'Connected Electric Micromobility Companion Experience',
    category: 'Product & UI/UX',
    year: '2025',
    client: 'Veloce Urban Motors',
    role: 'Lead UI/UX Designer & Prototype Engineer',
    timeline: '9 Weeks',
    featured: false,
    image: veloceMobilityImg,
    imageAlt: 'Two floating dark titanium smartphones displaying minimalist dark-mode route maps and radial speed telemetry gauges',
    summary:
      'A glanceable rider telemetry app and web fleet portal built around high-contrast dark surfaces, intuitive range rings, and one-handed ride controls.',
    tags: ['Mobile UX', 'Interactive Prototype', 'React', 'Framer Motion', 'Telemetry UI'],
    metrics: [
      { value: '-35%', label: 'Task glance duration' },
      { value: '4.8★', label: 'App Store rating' },
      { value: '120K+', label: 'Active urban riders' },
    ],
    liveUrl: 'https://example.com/veloce-mobility',
    repoUrl: 'https://github.com/',
    overview:
      'Riders interacting with an electric vehicle companion interface need immediate clarity in both bright daylight and night conditions — range, charge state, lock status, and turn cues at a glance.',
    challenge:
      'Translating live battery, torque, and GPS telemetry into a serene, legible interface free of automotive dashboard clutter.',
    approach:
      'We crafted radial SVG telemetry rings paired with tactile Framer Motion gestures and crisp contrast thresholds, validated across outdoor sunlight and low-light riding scenarios.',
    highlights: [
      {
        title: 'Glanceable Radial Telemetry',
        description:
          'Custom SVG range and regeneration meters communicate battery confidence in under half a second.',
      },
      {
        title: 'Touch-First Safety Ergonomics',
        description:
          'All primary controls anchored inside the lower thumb arc with minimum 48px touch targets and clear tactile feedback.',
      },
      {
        title: 'Companion Web Fleet Dashboard',
        description:
          'Shared React component tokens bridge the mobile companion and desktop fleet diagnostics portal seamlessly.',
      },
    ],
    deliverables: ['Mobile UX Architecture', 'Interactive Prototypes', 'Telemetry Components', 'Design Specs'],
  },
  {
    id: '06',
    slug: 'lumina-labs',
    title: 'Lumina Labs',
    subtitle: 'Creative AI Synthesis Studio & Interactive Playground',
    category: 'Creative Dev',
    year: '2024',
    client: 'Lumina Research',
    role: 'Design Engineer & Brand Technologist',
    timeline: '7 Weeks',
    featured: false,
    image: luminaLabsImg,
    imageAlt: 'Minimalist translucent fluted optical glass monolith refracting silver-white and muted champagne light caustics on obsidian stone',
    summary:
      'A restrained, gallery-inspired web platform for a generative visual research lab — replacing cliché sci-fi neon with sculptural optics and crisp interaction.',
    tags: ['Creative Dev', 'React', 'GSAP', 'Interactive UI', 'Brand System'],
    metrics: [
      { value: '18K+', label: 'Waitlist signups' },
      { value: '1.1s', label: 'Interactive load' },
      { value: 'SOTD', label: 'Design showcase pick' },
    ],
    liveUrl: 'https://example.com/lumina-labs',
    repoUrl: 'https://github.com/',
    overview:
      'Lumina Research builds optical simulation and creative synthesis tools for industrial designers and filmmakers. They wanted to break away from dark-purple glowing AI clichés.',
    challenge:
      'Conveying cutting-edge computational optics with understated warmth, human sensibility, and responsive interactive previews.',
    approach:
      'Drawing from physical lenses and architectural glass, we built a monochrome-and-champagne editorial canvas with subtle pointer-reactive spotlight surfaces and silky GSAP scroll transitions.',
    highlights: [
      {
        title: 'Optical Surface System',
        description:
          'Subtle hairline specular borders and cursor-tracked radial light cues create tactile depth without heavy blur performance penalties.',
      },
      {
        title: 'Live Parameter Sandbox',
        description:
          'Interactive frontend preview controls allow visitors to experience the lab’s visual craft directly on the landing page.',
      },
      {
        title: 'Lightweight Modular Bundle',
        description:
          'Route-level code splitting and optimized imagery keep total initial JavaScript lean and smooth on mobile devices.',
      },
    ],
    deliverables: ['Brand Web Direction', 'Interactive Sandbox UI', 'GSAP Scroll Choreography', 'React Codebase'],
  },
]

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getNextProject(currentSlug) {
  const index = PROJECTS.findIndex((p) => p.slug === currentSlug)
  if (index === -1) return PROJECTS[0]
  return PROJECTS[(index + 1) % PROJECTS.length]
}
