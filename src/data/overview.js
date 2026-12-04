/**
 * ============================================================================
 * OVERVIEW & SITE-WIDE CONTENT
 * Edit all navigation labels, hero copy, department overview text, stats,
 * and footer details in this file without touching any React component.
 * ============================================================================
 */

export const siteMeta = {
  departmentShort: 'ECE Dept.',
  departmentFull: 'Department of Electrical & Computer Engineering',
  schoolLabel: 'Faculty of Engineering & Applied Sciences',
  skipToContent: 'Skip to main content',
  menuOpenLabel: 'Open navigation menu',
  menuCloseLabel: 'Close navigation menu',
  themeToggle: {
    switchToDark: 'Switch to dark mode',
    switchToLight: 'Switch to light mode',
    darkLabel: 'Dark',
    lightLabel: 'Light',
  },
  navLinks: [
    { id: 'overview', label: 'Overview' },
    { id: 'streams', label: 'Streams' },
    { id: 'projects', label: 'Projects' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'feedback', label: 'Community' },
  ],
};

export const heroContent = {
  eyebrow: 'B.Sc. in Electrical & Computer Engineering',
  titleLine1: 'Design the Systems That',
  titleAccent: 'Power, Compute & Connect',
  titleLine2: 'the Modern World.',
  description:
    'From renewable energy grids and custom silicon chips to wireless networks, intelligent computers, and automated factories—discover how our five-year program helps you turn curiosity into real-world engineering.',
  primaryCta: {
    label: 'Explore Streams',
    href: '#streams',
  },
  secondaryCta: {
    label: 'View Curriculum',
    href: '#curriculum',
  },
  highlights: [
    { label: 'Program Length', value: '5 Years / 10 Semesters' },
    { label: 'Specializations', value: '5 Distinct Streams' },
    { label: 'Learning Style', value: 'Labs, Design & Capstone' },
  ],
  oscilloscopeLabel: 'SIGNAL BUS // ECE-2026 // 5 STREAMS ACTIVE',
  chipLabel: 'ECE CORE',
};

export const overviewContent = {
  eyebrow: '01 / Mission Overview',
  title: 'What Is Electrical & Computer Engineering?',
  subtitle:
    'A clear mission briefing for prospective and current students exploring how electricity, silicon hardware, and intelligent software unite to shape the modern world.',
  telemetryTag: 'TELEMETRY // ECE-OVERVIEW-01',
  telemetryStatus: '5 STREAMS ONLINE',
  pillarsHeading: 'Core Mission Pillars',
  pillarsSubheading: 'Select a module to inspect how ECE works from fundamental physics to career launch.',
  visualizerLabels: {
    systemBridge: 'SIGNAL & ENERGY ARCHITECTURE',
    orbitalImpact: 'GLOBAL INFRASTRUCTURE & SPACE LINKS',
    trajectory: '5-YEAR MISSION TRAJECTORY',
  },

  cards: [
    {
      id: 'what-is-ece',
      code: 'MODULE 01',
      icon: 'Lightbulb',
      title: 'The Big Picture',
      metricLabel: 'Core Synthesis',
      metricValue: 'Energy · Silicon · Code',
      visualType: 'system-bridge',
      body: 'Electrical and Computer Engineering (ECE) is the study of how energy, signals, and digital information are generated, processed, and controlled. It bridges physical hardware—like circuits, motors, sensors, and microchips—with intelligent software that makes devices fast, safe, and responsive.',
      highlights: [
        'Turns raw physics and mathematics into working physical hardware',
        'Connects high-power energy systems with nanoscale digital processors',
        'Equips you to design both the physical board and the code running on it',
      ],
    },
    {
      id: 'why-it-matters',
      code: 'MODULE 02',
      icon: 'Globe',
      title: 'Why It Matters Today',
      metricLabel: 'Global Frontier',
      metricValue: 'Clean Grid · AI · Space',
      visualType: 'orbital-impact',
      body: 'Clean power grids, smartphones, medical imaging scanners, electric vehicles, satellite communications, and modern AI data centers all depend on ECE engineers. Choosing this field puts you at the center of the technologies shaping sustainability, healthcare, and computing.',
      highlights: [
        'Powers decarbonization through solar microgrids and EV drivetrains',
        'Enables next-generation 5G/6G, satellite telemetry, and medical diagnostics',
        'Builds the custom silicon and edge hardware driving modern AI',
      ],
    },
    {
      id: 'what-graduates-do',
      code: 'MODULE 03',
      icon: 'Wrench',
      title: 'What Our Graduates Do',
      metricLabel: 'Degree Arc',
      metricValue: 'Core Y1–3 → Stream Y4–5',
      visualType: 'trajectory',
      body: 'During your first three years you build a shared foundation in math, physics, circuits, coding, and signals. In years four and five you specialize in one of five streams—designing hardware prototypes, simulating power grids, writing embedded firmware, or automating industrial plants.',
      highlights: [
        'Years 1–3 establish universal fluency across circuits, code, and signals',
        'Years 4–5 unlock deep specialization in one of five engineering streams',
        'Senior capstone teams build and test real hardware/software prototypes',
      ],
    },
  ],

  trajectoryTitle: 'Flight Plan: From First-Year Entry to Engineering Launch',
  trajectory: [
    {
      phase: 'STAGE 01',
      window: 'Years 1 – 2',
      title: 'Foundations & Lab Fluency',
      summary: 'Calculus, physics, C/Python programming, DC/AC circuits, and digital logic.',
    },
    {
      phase: 'STAGE 02',
      window: 'Year 3',
      title: 'Core Systems & Stream Discovery',
      summary: 'Microprocessors, DSP, electromagnetics, control theory, and junior design lab.',
    },
    {
      phase: 'STAGE 03',
      window: 'Year 4',
      title: 'Stream Specialization',
      summary: 'Enter Power, Microelectronics, Comms, Computer, or Industrial Control tracks.',
    },
    {
      phase: 'STAGE 04',
      window: 'Year 5',
      title: 'Senior Capstone & Launch',
      summary: 'Advanced electives, year-long hardware/software capstone, and career placement.',
    },
  ],

  careerBlock: {
    title: 'Mission Destinations: Where an ECE Degree Takes You',
    description:
      'ECE graduates lead projects across renewable energy utilities, aerospace & satellite teams, semiconductor foundries, telecom networks, robotics labs, and software engineering organizations.',
    paths: [
      { role: 'Power Grid & Renewable Energy Engineer', sector: 'ENERGY' },
      { role: 'VLSI & Chip Design Engineer', sector: 'SILICON' },
      { role: 'Embedded Systems & Firmware Developer', sector: 'EMBEDDED' },
      { role: 'RF & Wireless Network Architect', sector: 'TELECOM' },
      { role: 'Computer Hardware & Systems Engineer', sector: 'COMPUTE' },
      { role: 'Industrial Automation & Robotics Engineer', sector: 'ROBOTICS' },
      { role: 'Control Systems & Mechatronics Specialist', sector: 'CONTROL' },
      { role: 'Hardware-Software R&D Researcher', sector: 'AEROSPACE / R&D' },
    ],
  },

  stats: [
    {
      id: 'years',
      code: 'DUR-01',
      target: 5,
      suffix: ' YRS',
      label: 'Structured Degree Path',
      detail: '10 semesters from core science to senior capstone',
    },
    {
      id: 'streams',
      code: 'TRK-02',
      target: 5,
      suffix: '',
      label: 'Specialized Streams',
      detail: 'Choose the focus area that matches your strengths',
    },
    {
      id: 'labs',
      code: 'LAB-03',
      target: 18,
      suffix: '+',
      label: 'Teaching & Research Labs',
      detail: 'High-voltage, VLSI CAD, RF, embedded & PLC stations',
    },
    {
      id: 'placement',
      code: 'OUT-04',
      target: 94,
      suffix: '%',
      label: 'Graduate Placement',
      detail: 'Employed or in graduate study within 6 months',
    },
  ],
};

export const footerContent = {
  departmentName: 'Department of Electrical & Computer Engineering',
  tagline: 'Educating engineers who build reliable energy, silicon, communication, computing, and control systems.',
  quickNavTitle: 'Explore Sections',
  contactTitle: 'Department Office',
  locationTitle: 'Campus Location',
  socialTitle: 'Connect With Us',
  contact: {
    email: 'ece-admissions@university-ece.edu',
    phone: '+1 (555) 234-8910',
    officeHours: 'Mon – Fri, 8:30 AM – 4:30 PM',
  },
  location: {
    building: 'Maxwell Engineering Building, Block C, 2nd Floor',
    campus: 'North Innovation Campus',
    city: '1400 Circuit Drive, University District',
  },
  socialLinks: [
    { name: 'GitHub', label: 'Department Open-Source Labs', href: '#projects' },
    { name: 'LinkedIn', label: 'ECE Alumni Network', href: '#feedback' },
    { name: 'YouTube', label: 'Student Demo Showcase', href: '#streams' },
    { name: 'Newsletter', label: 'Curriculum & Advising Updates', href: '#curriculum' },
  ],
  copyright: '© 2026 Department of Electrical & Computer Engineering. Static Academic Guide.',
  builtNote: 'All stream, project, and course information can be updated from src/data/.',
};
