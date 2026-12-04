/**
 * ============================================================================
 * 5-YEAR / 10-SEMESTER CURRICULUM DATA
 * Years 1-3 focus on shared common foundations; Years 4-5 introduce stream
 * specialization alongside capstone design. Edit courses, credits, and
 * descriptions directly in this file.
 * ============================================================================
 */

export const curriculumSection = {
  eyebrow: '04 / Academic Roadmap',
  title: 'Five-Year, 10-Semester Curriculum',
  subtitle:
    'Start with strong fundamentals in mathematics, physics, circuits, and computing during Years 1–3, then specialize deeply in your chosen stream across Years 4–5. Click any course to read its overview.',
  yearTabAriaLabel: 'Curriculum Academic Years',
  commonBadge: 'Common Core',
  streamBadge: 'Stream Track',
  creditsUnit: 'Cr',
  totalCreditsLabel: 'Semester Credits',
  expandHint: 'Click any course row to expand description',
  legendTitle: 'How the 5-Year Program Progresses',
  legendDescription:
    'Years 1–3 build universal ECE fluency across all five areas. In Year 4 and Year 5, stream-specific courses unlock deep expertise while senior capstone teams solve real engineering problems.',
};

export const curriculumYears = [
  {
    year: 1,
    tabLabel: 'Year 1',
    subtitle: 'Foundations in Math, Physics & Computing',
    focusBadge: '100% Common Foundation',
    semesters: [
      {
        id: 'sem-1',
        name: 'Semester 1',
        subtitle: 'Building Your Scientific Toolkit',
        courses: [
          {
            code: 'MATH 101',
            name: 'Calculus I: Differential & Integral',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Introduces limits, derivatives, and integrals with an emphasis on rates of change and area modeling. These tools form the mathematical language used later to describe electrical currents, waveforms, and dynamic systems.',
          },
          {
            code: 'PHYS 101',
            name: 'Engineering Mechanics & Waves',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Covers motion, energy conservation, oscillations, and mechanical waves through lectures and lab experiments. Understanding resonance and harmonic motion prepares students for electrical circuits and signal analysis.',
          },
          {
            code: 'CS 101',
            name: 'Structured Programming in C/Python',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Teaches problem-solving with variables, loops, functions, pointers, and basic data structures from zero prior experience. Students write clean programs to analyze data and automate engineering calculations.',
          },
          {
            code: 'ECE 101',
            name: 'Introduction to Electrical & Computer Engineering',
            credits: 2,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'A welcoming tour of all five ECE streams featuring hands-on mini-labs with breadboards, multimeters, sensors, and microcontrollers. Helps first-year students connect classroom math to real devices.',
          },
          {
            code: 'ENG 101',
            name: 'Technical Communication & Engineering Ethics',
            credits: 2,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Develops clear technical writing, diagramming, and oral presentation skills alongside professional engineering ethics. Students learn to document lab findings clearly for both technical and non-technical audiences.',
          },
        ],
      },
      {
        id: 'sem-2',
        name: 'Semester 2',
        subtitle: 'Electricity, Linear Algebra & Digital Basics',
        courses: [
          {
            code: 'MATH 102',
            name: 'Calculus II & Multivariable Foundations',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Extends integration techniques, infinite series, vectors, and partial derivatives into three dimensions. Essential for modeling electric and magnetic fields as well as multi-variable control systems.',
          },
          {
            code: 'PHYS 102',
            name: 'Electricity, Magnetism & Optics',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Explores electric charges, voltage, magnetic induction, and wave optics in depth. Connects physical laws directly to capacitors, inductors, transformers, and fiber-optic communication.',
          },
          {
            code: 'MATH 104',
            name: 'Linear Algebra for Engineers',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Focuses on matrices, eigenvalues, vector spaces, and solving large linear systems. Matrix methods power everything from power-grid load flow to computer graphics and modern state-space control.',
          },
          {
            code: 'ECE 102',
            name: 'Electric Circuits I (DC & AC Fundamentals)',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Introduces Ohm’s law, Kirchhoff’s laws, nodal/mesh analysis, Thevenin equivalents, and phasor AC analysis. Weekly lab sessions give students confidence wiring circuits and reading oscilloscopes.',
          },
          {
            code: 'ECE 104',
            name: 'Engineering CAD & Workshop Practice',
            credits: 2,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Hands-on training in schematic capture, basic PCB soldering, 3D enclosure CAD, and lab safety. Students build and test their first simple electronic gadget from schematic to enclosure.',
          },
        ],
      },
    ],
  },
  {
    year: 2,
    tabLabel: 'Year 2',
    subtitle: 'Core Circuits, Digital Logic & Signals',
    focusBadge: '100% Common Core',
    semesters: [
      {
        id: 'sem-3',
        name: 'Semester 3',
        subtitle: 'Transient Circuits & Digital Foundations',
        courses: [
          {
            code: 'MATH 201',
            name: 'Differential Equations & Transforms',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Covers ordinary differential equations and Laplace transforms for analyzing systems that change over time. Provides the exact toolkit needed to predict how circuits and mechanical actuators respond to inputs.',
          },
          {
            code: 'ECE 201',
            name: 'Electric Circuits II (Transients & Three-Phase)',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Analyzes RLC transient responses, frequency-domain transfer functions, resonance, magnetically coupled circuits, and balanced three-phase power. Bridges basic circuit theory to power systems and filters.',
          },
          {
            code: 'ECE 203',
            name: 'Digital Logic Design',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Teaches binary arithmetic, Boolean algebra, Karnaugh maps, combinational gates, flip-flops, and finite state machines. Students simulate and implement digital counters and controllers on FPGA boards.',
          },
          {
            code: 'CS 201',
            name: 'Data Structures & Object-Oriented Design',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Explores trees, graphs, hash maps, sorting algorithms, and modular C++ design. Strong software organization helps ECE students write reliable firmware and engineering simulation tools.',
          },
          {
            code: 'STAT 201',
            name: 'Probability & Random Signals',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Introduces probability distributions, random variables, expectation, and noise modeling. Crucial for understanding wireless communication errors, sensor uncertainty, and chip manufacturing tolerances.',
          },
        ],
      },
      {
        id: 'sem-4',
        name: 'Semester 4',
        subtitle: 'Electronics, Signals & Electromagnetics',
        courses: [
          {
            code: 'ECE 202',
            name: 'Electronic Devices & Analog Circuits I',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Introduces semiconductor diodes, bipolar transistors (BJTs), MOSFETs, and operational amplifiers. Students design and test voltage regulators, audio amplifiers, and active sensor conditioning circuits.',
          },
          {
            code: 'ECE 204',
            name: 'Signals and Systems',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Examines continuous-time and discrete-time signals using Fourier series, Fourier transforms, convolution, and z-transforms. Reveals how audio, images, and radio waves can be filtered and analyzed mathematically.',
          },
          {
            code: 'ECE 206',
            name: 'Applied Electromagnetics',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Develops Maxwell’s equations, transmission lines, impedance matching, and electromagnetic wave propagation. Explains why high-speed PCB traces behave like transmission lines and how antennas radiate.',
          },
          {
            code: 'ECE 208',
            name: 'Computer Organization & Assembly',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Unpacks how a CPU executes machine instructions using registers, ALUs, memory hierarchies, and assembly language. Connects software code directly to the digital logic gates underneath.',
          },
          {
            code: 'MATH 204',
            name: 'Numerical Methods for Engineering',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Teaches computational root-finding, numerical integration, curve fitting, and iterative matrix solvers in MATLAB/Python. Equips students to solve nonlinear engineering models that lack pen-and-paper solutions.',
          },
        ],
      },
    ],
  },
  {
    year: 3,
    tabLabel: 'Year 3',
    subtitle: 'System Building Blocks & Pre-Stream Core',
    focusBadge: 'Core Systems + Stream Preview',
    semesters: [
      {
        id: 'sem-5',
        name: 'Semester 5',
        subtitle: 'Microprocessors, Analog II & Machines',
        courses: [
          {
            code: 'ECE 301',
            name: 'Microprocessors & Interfacing',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Covers microcontroller architecture, interrupts, timers, ADC/DAC conversion, and SPI/I2C/UART serial protocols. Students build real hardware interfaces connecting sensors, motors, and displays.',
          },
          {
            code: 'ECE 303',
            name: 'Analog & Integrated Electronics II',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Advances into multistage transistor amplifiers, frequency response, feedback topologies, and oscillator circuits. Builds intuition for both board-level analog design and integrated circuit blocks.',
          },
          {
            code: 'ECE 305',
            name: 'Electromechanical Energy Conversion',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Studies magnetic circuits, single- and three-phase transformers, DC machines, synchronous generators, and induction motors. Forms the backbone of power generation and industrial motor drives.',
          },
          {
            code: 'ECE 307',
            name: 'Digital Signal Processing (DSP)',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Teaches sampling theory, Fast Fourier Transform (FFT), FIR/IIR digital filter design, and quantization effects. Students process real audio and sensor streams in software and on DSP hardware.',
          },
          {
            code: 'ECE 309',
            name: 'Instrumentation & Electronic Measurements',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Explores sensor physics, Wheatstone bridges, noise reduction, grounding/shielding, and data acquisition systems. Teaches how to measure physical quantities accurately in noisy real-world environments.',
          },
        ],
      },
      {
        id: 'sem-6',
        name: 'Semester 6',
        subtitle: 'Control, Communications, Power & Embedded Foundations',
        courses: [
          {
            code: 'ECE 302',
            name: 'Control Systems Engineering',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Introduces feedback loop modeling, stability criteria, root locus, Bode plots, and PID controller tuning. Teaches how to make physical systems fast, accurate, and resistant to disturbances.',
          },
          {
            code: 'ECE 304',
            name: 'Principles of Communication Systems',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Covers analog and digital modulation (AM, FM, PSK, QAM), channel bandwidth, and signal-to-noise tradeoffs. Demonstrates how reliable wireless and wired links transmit data over imperfect channels.',
          },
          {
            code: 'ECE 306',
            name: 'Power Electronics Fundamentals',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Examines switching converters—buck, boost, rectifiers, and inverters—using MOSFETs and IGBTs. Essential for laptop chargers, solar inverters, EV drivetrains, and precision motor control.',
          },
          {
            code: 'ECE 308',
            name: 'Embedded Systems & Hardware Description (HDL)',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Combines real-time embedded C design with Verilog hardware synthesis on FPGAs. Prepares students for both Computer Engineering and Microelectronics specializations.',
          },
          {
            code: 'ECE 310',
            name: 'Junior Interdisciplinary Design Lab',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Team-based mini-capstone where students combine circuits, firmware, and testing before declaring their Year 4 stream. Includes guided faculty advising to help match each student with the right stream.',
          },
        ],
      },
    ],
  },
  {
    year: 4,
    tabLabel: 'Year 4',
    subtitle: 'Stream Specialization Begins',
    focusBadge: 'Stream Specialization + Core',
    semesters: [
      {
        id: 'sem-7',
        name: 'Semester 7',
        subtitle: 'Entering Your Chosen Specialization',
        courses: [
          {
            code: 'ECE 401',
            name: 'Engineering Economics & Project Management',
            credits: 3,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Covers cost-benefit analysis, lifecycle budgeting, risk assessment, and agile engineering team management. Helps graduating engineers design solutions that are both technically sound and economically viable.',
          },
          {
            code: 'PWR 411',
            name: 'Power Systems Analysis & Load Flow',
            credits: 4,
            type: 'stream',
            trackLabel: 'Power Stream',
            overview:
              'Models transmission networks, per-unit systems, bus admittance matrices, and AC load-flow algorithms. Students simulate regional grids and evaluate voltage stability under peak demand.',
          },
          {
            code: 'MIC 411',
            name: 'Solid-State Physics & VLSI Technology',
            credits: 4,
            type: 'stream',
            trackLabel: 'Microelectronics Stream',
            overview:
              'Explores carrier transport, MOSFET scaling, CMOS fabrication steps, and static CMOS logic layout. Students design standard cells and verify parasitic delays using SPICE and layout CAD.',
          },
          {
            code: 'COM 411',
            name: 'Digital Communications & Information Theory',
            credits: 4,
            type: 'stream',
            trackLabel: 'Electronics & Comm Stream',
            overview:
              'Analyzes matched filtering, bit-error-rate performance, channel capacity, and forward error-correcting codes. Explains how modern Wi-Fi, 5G, and deep-space links achieve high data rates cleanly.',
          },
          {
            code: 'CMP 411',
            name: 'Advanced Computer Architecture',
            credits: 4,
            type: 'stream',
            trackLabel: 'Computer Stream',
            overview:
              'Studies instruction pipelining, branch prediction, cache coherence, out-of-order execution, and RISC-V multi-core systems. Students profile performance bottlenecks using cycle-accurate simulators.',
          },
          {
            code: 'IND 411',
            name: 'Industrial Automation, PLCs & SCADA',
            credits: 4,
            type: 'stream',
            trackLabel: 'Industrial Control Stream',
            overview:
              'Teaches Programmable Logic Controllers (ladder logic and structured text), industrial sensors, HMI dashboards, and Modbus/OPC-UA networking. Students automate physical conveyor and process rigs.',
          },
        ],
      },
      {
        id: 'sem-8',
        name: 'Semester 8',
        subtitle: 'Deep Stream Labs & Internship Prep',
        courses: [
          {
            code: 'ECE 402',
            name: 'Engineering Research Methods & Capstone Proposal',
            credits: 2,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Guides teams through literature review, system requirements, architecture tradeoffs, and prototype planning for their Year 5 Senior Capstone project.',
          },
          {
            code: 'PWR 412',
            name: 'Power System Protection & Switchgear',
            credits: 4,
            type: 'stream',
            trackLabel: 'Power Stream',
            overview:
              'Covers symmetrical/unsymmetrical fault calculations, digital protective relays, circuit breakers, and substation coordination. Ensures grid equipment isolates faults rapidly without cascading outages.',
          },
          {
            code: 'MIC 412',
            name: 'Analog & Mixed-Signal CMOS IC Design',
            credits: 4,
            type: 'stream',
            trackLabel: 'Microelectronics Stream',
            overview:
              'Designs current mirrors, differential operational transconductance amplifiers, bandgap references, and data converters on silicon. Students run corner and Monte Carlo simulations for manufacturability.',
          },
          {
            code: 'COM 412',
            name: 'RF Engineering, Antennas & Microwave Circuits',
            credits: 4,
            type: 'stream',
            trackLabel: 'Electronics & Comm Stream',
            overview:
              'Introduces S-parameters, Smith chart impedance matching, low-noise amplifiers, microstrip filters, and antenna radiation patterns. Labs feature Vector Network Analyzer measurements.',
          },
          {
            code: 'CMP 412',
            name: 'Operating Systems & Computer Networks',
            credits: 4,
            type: 'stream',
            trackLabel: 'Computer Stream',
            overview:
              'Unpacks process scheduling, virtual memory, file systems, TCP/IP protocol stacks, and real-time kernel concepts. Prepares students to build robust networked and embedded Linux systems.',
          },
          {
            code: 'IND 412',
            name: 'Modern State-Space & Digital Control',
            credits: 4,
            type: 'stream',
            trackLabel: 'Industrial Control Stream',
            overview:
              'Moves beyond classical PID into state-space modeling, controllability, observers, LQR optimal control, and discrete-time controllers implemented on microcontrollers.',
          },
        ],
      },
    ],
  },
  {
    year: 5,
    tabLabel: 'Year 5',
    subtitle: 'Advanced Electives & Senior Capstone',
    focusBadge: 'Senior Specialization + Thesis',
    semesters: [
      {
        id: 'sem-9',
        name: 'Semester 9',
        subtitle: 'Advanced Stream Topics & Capstone Build',
        courses: [
          {
            code: 'ECE 501',
            name: 'Senior Capstone Design Project I',
            credits: 4,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'First half of the flagship year-long engineering design experience. Interdisciplinary or stream-focused teams design schematics, simulate architectures, order components, and test initial subsystems.',
          },
          {
            code: 'PWR 511',
            name: 'Renewable Energy & Smart Microgrids',
            credits: 3,
            type: 'stream',
            trackLabel: 'Power Stream',
            overview:
              'Examines solar PV, wind turbine generators, battery energy storage systems, grid-forming inverters, and microgrid energy management algorithms.',
          },
          {
            code: 'MIC 511',
            name: 'Digital VLSI Architecture & Verification',
            credits: 3,
            type: 'stream',
            trackLabel: 'Microelectronics Stream',
            overview:
              'Covers SystemVerilog synthesis, static timing analysis, low-power design techniques, and functional verification for complex system-on-chip blocks.',
          },
          {
            code: 'COM 511',
            name: 'Wireless Networks, 5G & Optical Systems',
            credits: 3,
            type: 'stream',
            trackLabel: 'Electronics & Comm Stream',
            overview:
              'Explores OFDM, MIMO spatial multiplexing, cellular resource scheduling, and high-capacity optical fiber links used in global telecom backbones.',
          },
          {
            code: 'CMP 511',
            name: 'Hardware-Software Co-Design & Edge AI',
            credits: 3,
            type: 'stream',
            trackLabel: 'Computer Stream',
            overview:
              'Teaches FPGA hardware acceleration, quantized neural inference, DMA pipelines, and power-performance profiling for intelligent edge computing devices.',
          },
          {
            code: 'IND 511',
            name: 'Robotics, Mechatronics & Motion Control',
            credits: 3,
            type: 'stream',
            trackLabel: 'Industrial Control Stream',
            overview:
              'Integrates forward/inverse kinematics, servo drives, sensor fusion, and trajectory planning for robotic manipulators and autonomous mobile platforms.',
          },
        ],
      },
      {
        id: 'sem-10',
        name: 'Semester 10',
        subtitle: 'Capstone Delivery & Industry Readiness',
        courses: [
          {
            code: 'ECE 502',
            name: 'Senior Capstone Design Project II & Expo',
            credits: 6,
            type: 'common',
            trackLabel: 'Common Core',
            overview:
              'Completes full hardware/software integration, reliability testing, documentation, and live demonstration of the Senior Capstone project before faculty and industry partners.',
          },
          {
            code: 'PWR 512',
            name: 'High-Voltage Engineering & Electric Drives',
            credits: 3,
            type: 'stream',
            trackLabel: 'Power Stream',
            overview:
              'Studies dielectric breakdown, insulation coordination, lightning protection, and variable-frequency vector control for EV traction and heavy industry.',
          },
          {
            code: 'MIC 512',
            name: 'MEMS Sensors & Semiconductor Testing',
            credits: 3,
            type: 'stream',
            trackLabel: 'Microelectronics Stream',
            overview:
              'Introduces micro-electromechanical accelerometers/gyroscopes, design-for-testability (DFT), scan chains, and automated wafer-level validation.',
          },
          {
            code: 'COM 512',
            name: 'Satellite, Radar & Software-Defined Radio',
            credits: 3,
            type: 'stream',
            trackLabel: 'Electronics & Comm Stream',
            overview:
              'Applies link budgets, Doppler radar signal processing, and real-time SDR transceivers to space and aerospace communication challenges.',
          },
          {
            code: 'CMP 512',
            name: 'Embedded Security & Distributed Systems',
            credits: 3,
            type: 'stream',
            trackLabel: 'Computer Stream',
            overview:
              'Examines hardware roots of trust, side-channel defenses, fault-tolerant distributed protocols, and secure over-the-air firmware deployment.',
          },
          {
            code: 'IND 512',
            name: 'Process Safety, Predictive Maintenance & AI Control',
            credits: 3,
            type: 'stream',
            trackLabel: 'Industrial Control Stream',
            overview:
              'Covers fault detection and isolation, SIL safety instrumented systems, model predictive control (MPC), and data-driven condition monitoring.',
          },
        ],
      },
    ],
  },
];
