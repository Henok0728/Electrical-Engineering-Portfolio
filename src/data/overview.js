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
  eyebrow: '01 / Department Overview',
  title: 'What Is Electrical & Computer Engineering?',
  subtitle:
    'A clear guide for prospective and current students wondering how electricity, hardware, and software come together.',

  cards: [
    {
      id: 'what-is-ece',
      icon: 'Lightbulb',
      title: 'The Big Picture',
      body: 'Electrical and Computer Engineering (ECE) is the study of how energy, signals, and digital information are generated, processed, and controlled. It bridges physical hardware—like circuits, motors, sensors, and microchips—with intelligent software that makes devices fast, safe, and responsive.',
    },
    {
      id: 'why-it-matters',
      icon: 'Globe',
      title: 'Why It Matters Today',
      body: 'Clean power grids, smartphones, medical imaging scanners, electric vehicles, satellite communications, and modern AI data centers all depend on ECE engineers. Choosing this field puts you at the center of the technologies shaping sustainability, healthcare, and computing.',
    },
    {
      id: 'what-graduates-do',
      icon: 'Wrench',
      title: 'What Our Graduates Do',
      body: 'During your first three years you build a shared foundation in math, physics, circuits, coding, and signals. In years four and five you specialize in one of five streams—designing hardware prototypes, simulating power grids, writing embedded firmware, or automating industrial plants.',
    },
  ],

  careerBlock: {
    title: 'Where an ECE Degree Can Take You',
    description:
      'ECE graduates work across energy utilities, semiconductor companies, telecom operators, robotics firms, software engineering teams, and research labs.',
    paths: [
      'Power Grid & Renewable Energy Engineer',
      'VLSI & Chip Design Engineer',
      'Embedded Systems & Firmware Developer',
      'RF & Wireless Network Architect',
      'Computer Hardware & Systems Engineer',
      'Industrial Automation & Robotics Engineer',
      'Control Systems & Mechatronics Specialist',
      'Hardware-Software R&D Researcher',
    ],
  },

  stats: [
    {
      id: 'years',
      target: 5,
      suffix: ' Yrs',
      label: 'Structured Degree Path',
      detail: '10 semesters from core science to senior capstone',
    },
    {
      id: 'streams',
      target: 5,
      suffix: '',
      label: 'Specialized Streams',
      detail: 'Choose the focus area that matches your strengths',
    },
    {
      id: 'labs',
      target: 18,
      suffix: '+',
      label: 'Teaching & Research Labs',
      detail: 'High-voltage, VLSI CAD, RF, embedded & PLC stations',
    },
    {
      id: 'placement',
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
