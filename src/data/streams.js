/**
 * ============================================================================
 * STREAMS & STREAM-FINDER QUIZ DATA
 * Edit the 5 engineering streams and the "Which stream fits you?" quiz here.
 * ============================================================================
 */

export const streamsSection = {
  eyebrow: '02 / Academic Streams',
  title: 'Five Ways to Specialize in ECE',
  subtitle:
    'Every student starts with the same core engineering toolkit, then chooses one of five focused streams in later years. Click a stream to explore what you will learn and build.',
  tabListAriaLabel: 'ECE Engineering Streams',
  labels: {
    whatTheyDo: 'What Engineers in This Stream Do',
    analogyPrefix: 'In everyday terms:',
    skillsHeading: 'Key Skills You Build',
    careersHeading: 'Career Opportunities',
    projectsHeading: 'Selected Student Projects',
    viewAllProjects: 'Explore in Project Gallery',
  },
};

export const streams = [
  {
    id: 'power',
    name: 'Power Engineering',
    shortName: 'Power',
    icon: 'Zap',
    badge: 'STR-01 // ENERGY & GRIDS',
    tagline: 'Generating, converting, and delivering clean electrical energy at scale.',
    description:
      'Power engineers keep the lights on—and make sure future electricity comes from clean, resilient sources. You learn how high-voltage transmission lines, transformers, electric motors, solar inverters, and smart microgrids safely deliver energy from power plants to homes, factories, and EV chargers.',
    analogy: 'Think of it as the heart and circulatory system of modern society’s energy.',
    skills: [
      'Power System Analysis & Load Flow',
      'Power Electronics & Solar Inverters',
      'Electrical Machines & Motor Drives',
      'High-Voltage Protection & Relays',
      'Smart Grids & Energy Storage Integration',
      'ETAP / MATLAB Simulink Modeling',
    ],
    careers: [
      'Power Systems & Grid Planning Engineer',
      'Renewable Energy & Microgrid Specialist',
      'Electric Vehicle Powertrain Engineer',
      'Substation & Protection Engineer',
      'Power Electronics Hardware Designer',
    ],
    featuredProjectIds: ['pwr-microgrid', 'pwr-ev-inverter', 'pwr-fault-locator'],
  },
  {
    id: 'microelectronics',
    name: 'Microelectronics Engineering',
    shortName: 'Microelectronics',
    icon: 'Cpu',
    badge: 'STR-02 // SILICON & VLSI',
    tagline: 'Designing the microscopic transistors and integrated circuits inside every smart device.',
    description:
      'Microelectronics engineers work at the nanometer scale where physics meets circuit design. You study how semiconductor materials behave and how billions of tiny transistors are arranged on a silicon wafer to create processors, memory chips, medical biosensors, and ultra-low-power integrated circuits.',
    analogy: 'Like designing a bustling city of billions of switches on a piece of silicon smaller than a fingernail.',
    skills: [
      'Semiconductor Device Physics',
      'Analog & Digital CMOS IC Design',
      'VLSI Layout & Physical Verification',
      'Verilog / SystemVerilog RTL Design',
      'Low-Power Mixed-Signal Circuits',
      'Cadence / SPICE Circuit Simulation',
    ],
    careers: [
      'ASIC / VLSI Design Engineer',
      'Analog & Mixed-Signal IC Designer',
      'Semiconductor Process & Test Engineer',
      'Chip Verification & Physical Design Engineer',
      'MEMS & Sensor Hardware Developer',
    ],
    featuredProjectIds: ['mic-risc-core', 'mic-ecg-afe', 'mic-sram-compiler'],
  },
  {
    id: 'electronics-communication',
    name: 'Electronics and Communication Engineering',
    shortName: 'Electronics & Comm',
    icon: 'Radio',
    badge: 'STR-03 // SIGNALS & WIRELESS',
    tagline: 'Moving voice, video, and sensor data reliably across air, fiber, and space.',
    description:
      'Electronics and Communication engineers design the circuits and algorithms that carry information across the globe. From smartphone antennas, 5G wireless links, and optical fiber networks to radar and satellite receivers, you learn how signals are shaped, amplified, filtered, and recovered without noise.',
    analogy: 'The translators and highways that let devices whisper across a room or beam data from orbit.',
    skills: [
      'Analog & High-Frequency RF Circuits',
      'Digital Signal Processing (DSP)',
      'Wireless Modulation & Coding Theory',
      'Antenna Design & Electromagnetics',
      'Optical Fiber & Satellite Links',
      'Software-Defined Radio (SDR)',
    ],
    careers: [
      'RF & Microwave Hardware Engineer',
      'Wireless & 5G/6G Systems Engineer',
      'Digital Signal Processing Engineer',
      'Telecommunications Network Architect',
      'Radar, Avionics & Satellite Engineer',
    ],
    featuredProjectIds: ['ece-lora-mesh', 'ece-sdr-weather', 'ece-patch-antenna'],
  },
  {
    id: 'computer',
    name: 'Computer Engineering',
    shortName: 'Computer Eng.',
    icon: 'Laptop',
    badge: 'STR-04 // ARCHITECTURE & EMBEDDED',
    tagline: 'Bridging hardware architecture, embedded firmware, and high-performance software.',
    description:
      'Computer engineers understand both sides of computing: how processors are built in hardware and how operating systems, networks, and applications run efficiently on top of them. You design FPGA accelerators, program microcontrollers, build real-time operating systems, and secure networked devices.',
    analogy: 'The architects who speak fluent silicon and fluent software at the same time.',
    skills: [
      'Computer Architecture & Processor Design',
      'Embedded C/C++ & RTOS Firmware',
      'FPGA Prototyping & Hardware Acceleration',
      'Computer Networks & IoT Security',
      'Operating Systems & Parallel Computing',
      'Edge AI & Hardware-Software Co-Design',
    ],
    careers: [
      'Embedded Systems & Firmware Engineer',
      'Computer Architect / FPGA Engineer',
      'Systems Software & Kernel Developer',
      'IoT & Edge Computing Engineer',
      'Hardware Security & Verification Specialist',
    ],
    featuredProjectIds: ['cmp-fpga-vision', 'cmp-rtos-rover', 'cmp-smart-gateway'],
  },
  {
    id: 'industrial-control',
    name: 'Industrial Control Engineering',
    shortName: 'Industrial Control',
    icon: 'Sliders',
    badge: 'STR-05 // AUTOMATION & ROBOTICS',
    tagline: 'Making machines, robots, and industrial plants precise, autonomous, and safe.',
    description:
      'Industrial Control engineers teach physical systems how to sense their surroundings and correct themselves automatically. Whether stabilizing a drone, regulating a water-treatment plant, or orchestrating robotic assembly arms with PLCs, you combine feedback math, sensors, actuators, and industrial networks.',
    analogy: 'The nervous system and reflexes that keep complex machines steady, fast, and accurate.',
    skills: [
      'Classical & Modern Feedback Control (PID, State-Space)',
      'PLC Programming & SCADA Systems',
      'Industrial Instrumentation & Sensors',
      'Robotics Kinematics & Actuation',
      'Process Safety & Fault Tolerance',
      'Industrial Protocols (Modbus, OPC-UA)',
    ],
    careers: [
      'Control Systems & Automation Engineer',
      'Robotics & Mechatronics Engineer',
      'PLC / SCADA Systems Integrator',
      'Process Instrumentation Engineer',
      'Autonomous Systems & Guidance Engineer',
    ],
    featuredProjectIds: ['ind-plc-sorting', 'ind-inverted-pendulum', 'ind-water-scada'],
  },
];

export const streamQuiz = {
  eyebrow: 'Interactive Advisor',
  title: 'Which Stream Fits You Best?',
  subtitle:
    'Answer five quick questions about the kinds of problems you enjoy. We will match your answers to one of our five ECE streams and jump right to it.',
  questionCounterLabel: 'Question',
  ofLabel: 'of',
  resultEyebrow: 'Recommended Match',
  resultIntro: 'Based on your interests, a great starting stream to explore is:',
  exploreButtonLabel: 'Inspect Stream Details',
  retakeButtonLabel: 'Retake Quiz',
  scoreBreakdownLabel: 'Your Compatibility Breakdown',
  questions: [
    {
      id: 'q1',
      prompt: 'When you look at a complex piece of technology, what makes you most curious?',
      options: [
        {
          id: 'q1-a',
          text: 'How massive amounts of clean energy are generated and moved without blackouts',
          weights: { power: 3, 'industrial-control': 1 },
        },
        {
          id: 'q1-b',
          text: 'How billions of microscopic switches fit on a tiny silicon chip',
          weights: { microelectronics: 3, computer: 1 },
        },
        {
          id: 'q1-c',
          text: 'How voices, images, and data travel invisibly through the air across miles',
          weights: { 'electronics-communication': 3, microelectronics: 1 },
        },
        {
          id: 'q1-d',
          text: 'How hardware and code team up to make smart devices think and react fast',
          weights: { computer: 3, 'industrial-control': 1 },
        },
      ],
    },
    {
      id: 'q2',
      prompt: 'Which weekend lab project sounds the most exciting to build?',
      options: [
        {
          id: 'q2-a',
          text: 'A solar-powered battery charger that automatically balances power loads',
          weights: { power: 3, 'electronics-communication': 1 },
        },
        {
          id: 'q2-b',
          text: 'A custom microchip amplifier or digital processor simulated down to the transistor',
          weights: { microelectronics: 3 },
        },
        {
          id: 'q2-c',
          text: 'A self-balancing two-wheeled robot or automated sorting conveyor',
          weights: { 'industrial-control': 3, computer: 1 },
        },
        {
          id: 'q2-d',
          text: 'A satellite weather receiver or long-range wireless sensor network',
          weights: { 'electronics-communication': 3, power: 1 },
        },
      ],
    },
    {
      id: 'q3',
      prompt: 'Which set of subjects do you enjoy working with most?',
      options: [
        {
          id: 'q3-a',
          text: 'Programming, algorithms, computer architecture, and operating systems',
          weights: { computer: 3, microelectronics: 1 },
        },
        {
          id: 'q3-b',
          text: 'Physics, solid-state materials, and precision analog circuit design',
          weights: { microelectronics: 3, 'electronics-communication': 1 },
        },
        {
          id: 'q3-c',
          text: 'Calculus, dynamic systems, robotics, and automated feedback loops',
          weights: { 'industrial-control': 3, power: 1 },
        },
        {
          id: 'q3-d',
          text: 'Electromagnetism, energy conversion, and large-scale electrical networks',
          weights: { power: 3, 'electronics-communication': 1 },
        },
      ],
    },
    {
      id: 'q4',
      prompt: 'What kind of work environment appeals to you after graduation?',
      options: [
        {
          id: 'q4-a',
          text: 'Control rooms, renewable energy plants, or EV powertrain test benches',
          weights: { power: 3, 'industrial-control': 1 },
        },
        {
          id: 'q4-b',
          text: 'Cleanrooms, semiconductor design houses, and nanoscale simulation labs',
          weights: { microelectronics: 3 },
        },
        {
          id: 'q4-c',
          text: 'Smart factories, robotics test arenas, or automated manufacturing lines',
          weights: { 'industrial-control': 3 },
        },
        {
          id: 'q4-d',
          text: 'Tech companies building embedded systems, telecom gear, or edge hardware',
          weights: { computer: 2, 'electronics-communication': 2 },
        },
      ],
    },
    {
      id: 'q5',
      prompt: 'If a system stops working properly, what problem would you most like to solve?',
      options: [
        {
          id: 'q5-a',
          text: 'Tracing weak radio signals and removing noise from a wireless link',
          weights: { 'electronics-communication': 3 },
        },
        {
          id: 'q5-b',
          text: 'Debugging why a robotic arm overshoots its target and tuning its response',
          weights: { 'industrial-control': 3 },
        },
        {
          id: 'q5-c',
          text: 'Speeding up slow hardware/firmware by optimizing processor pipelines',
          weights: { computer: 3, microelectronics: 1 },
        },
        {
          id: 'q5-d',
          text: 'Preventing voltage drops and improving efficiency in a campus microgrid',
          weights: { power: 3 },
        },
      ],
    },
  ],
};
