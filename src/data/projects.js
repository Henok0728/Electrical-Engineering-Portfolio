/**
 * ============================================================================
 * SELECTED STUDENT PROJECTS DATA
 * 15 projects (3 per stream). Every project includes tags, tools, year, team,
 * and an inline SVG theme key so no external image files are required.
 * ============================================================================
 */

export const projectsSection = {
  eyebrow: '03 / Student Innovations',
  title: 'Selected Projects Across All Streams',
  subtitle:
    'See how classroom theory becomes working hardware and software. Filter by stream and click any project to inspect its engineering stack, team, and outcomes.',
  allFilterLabel: 'All Streams',
  filterAriaLabel: 'Filter projects by engineering stream',
  cardCtaLabel: 'View Project Details',
  emptyMessage: 'No projects found for the selected stream.',
  modalLabels: {
    stream: 'Stream',
    year: 'Year',
    team: 'Student Team',
    tools: 'Tools & Technologies',
    overview: 'Technical Overview',
    highlights: 'Key Outcomes',
    close: 'Close modal',
  },
};

export const projects = [
  // --- POWER ENGINEERING (3) ---
  {
    id: 'pwr-microgrid',
    title: 'Solar-Battery Campus Microgrid Controller',
    streamId: 'power',
    streamName: 'Power Engineering',
    year: '2025',
    team: 'Maya Lin, Dawit Bekele, Noah Patel',
    tags: ['Microgrids', 'MPPT', 'Battery Storage'],
    tools: ['MATLAB Simulink', 'STM32', 'Three-Phase Inverter', 'Modbus'],
    summary:
      'An intelligent energy router that balances rooftop solar generation, lithium battery storage, and critical building loads during grid outages.',
    description:
      'Designed and tested a scaled 5 kW DC-coupled microgrid capable of seamless islanding in under 15 milliseconds. The team built a custom Perturb-and-Observe MPPT charge controller and coordinated bidirectional inverter switching to keep priority lab circuits online during simulated utility blackouts.',
    highlights: [
      'Achieved 96.2% peak solar-to-bus conversion efficiency in bench testing',
      'Seamless grid-to-island transition with zero microcontroller brownouts',
      'Live power-flow dashboard displaying voltage, frequency, and state-of-charge',
    ],
    svgTheme: 'power-grid',
  },
  {
    id: 'pwr-ev-inverter',
    title: 'GaN-Based Traction Inverter for Formula Electric',
    streamId: 'power',
    streamName: 'Power Engineering',
    year: '2025',
    team: 'Lucas Meyer, Priya Nair, Tariq Hassan',
    tags: ['Power Electronics', 'EV Drive', 'GaN'],
    tools: ['KiCad PCB', 'PLECS', 'GaN FETs', 'Field-Oriented Control'],
    summary:
      'Compact high-efficiency three-phase motor inverter built using Gallium Nitride switches for the university electric racecar.',
    description:
      'Replaced bulky silicon IGBT modules with a 4-layer thermal-managed GaN PCB stage running Field-Oriented Control (FOC) at 40 kHz PWM. The design cut switching losses dramatically and reduced inverter enclosure weight by 38% while handling regenerative braking.',
    highlights: [
      '38% weight reduction compared to the previous generation silicon inverter',
      'Closed-loop torque response under 2 ms during dynamometer runs',
      'Integrated hardware over-current and thermal shutdown protection',
    ],
    svgTheme: 'power-wave',
  },
  {
    id: 'pwr-fault-locator',
    title: 'Traveling-Wave Transmission Fault Locator',
    streamId: 'power',
    streamName: 'Power Engineering',
    year: '2024',
    team: 'Elena Novak, Samuel Osei',
    tags: ['Grid Protection', 'High Voltage', 'DSP'],
    tools: ['ETAP', 'Python', 'High-Speed ADC', 'GPS Sync'],
    summary:
      'Pinpoints short-circuit faults along long distribution feeders within 120 meters using synchronized high-frequency voltage transients.',
    description:
      'Developed an affordable substation edge node that captures high-speed fault-induced traveling waves using GPS-disciplined timestamps. Wavelet transforms separate genuine line faults from switching noise, dramatically accelerating field crew dispatch.',
    highlights: [
      'Validated across 120 simulated fault scenarios in ETAP and EMTP',
      'Located single-line-to-ground faults within ±120 meters on a 60 km line model',
      'Reduced false triggers from capacitor bank switching by 91%',
    ],
    svgTheme: 'power-pulse',
  },

  // --- MICROELECTRONICS ENGINEERING (3) ---
  {
    id: 'mic-risc-core',
    title: 'Low-Power 32-Bit RISC-V SoC Layout',
    streamId: 'microelectronics',
    streamName: 'Microelectronics Engineering',
    year: '2025',
    team: 'Kenji Sato, Hana Al-Mansoor, Jonah Park',
    tags: ['VLSI', 'RISC-V', 'ASIC Flow'],
    tools: ['SystemVerilog', 'OpenLane', 'Magic VLSI', 'SkyWater 130nm'],
    summary:
      'Complete RTL-to-GDSII silicon tapeout design of a 5-stage pipelined RISC-V processor with clock gating and UART/SPI peripherals.',
    description:
      'Implemented a clean RV32I processor core from scratch in SystemVerilog, verified it against compliance test suites, and drove the open-source ASIC physical design flow through synthesis, floorplanning, clock-tree synthesis, and DRC/LVS signoff on a 130nm CMOS process.',
    highlights: [
      'Passed 100% of RV32I ISA verification tests at 85 MHz target clock',
      'Reduced dynamic core power by 27% via fine-grained clock gating',
      'Zero DRC/LVS layout errors in final GDSII silicon submission',
    ],
    svgTheme: 'silicon-die',
  },
  {
    id: 'mic-ecg-afe',
    title: 'Sub-Microamp Wearable ECG Analog Front-End',
    streamId: 'microelectronics',
    streamName: 'Microelectronics Engineering',
    year: '2024',
    team: 'Aisha Khan, Matteo Conti',
    tags: ['Analog IC', 'Biomedical', 'Low Power'],
    tools: ['Cadence Virtuoso', 'HSPICE', '65nm CMOS', 'Monte Carlo'],
    summary:
      'Ultra-low-power instrumentation amplifier and bandpass filter IC engineered to capture clean heart signals for wearable health patches.',
    description:
      'Designed a chopper-stabilized CMOS instrumentation amplifier capable of rejecting 50/60 Hz power-line interference and electrode DC offsets without external bulky capacitors. The circuit operates on a 1.2 V supply while consuming less than 900 nanoamps.',
    highlights: [
      'Common-Mode Rejection Ratio (CMRR) exceeding 104 dB across process corners',
      'Total quiescent current draw of 840 nA at 1.2 V supply',
      'Input-referred noise kept below 2.1 µVrms in the 0.5–150 Hz ECG band',
    ],
    svgTheme: 'silicon-analog',
  },
  {
    id: 'mic-sram-compiler',
    title: 'Radiation-Hardened 6T/8T SRAM Bitcell Array',
    streamId: 'microelectronics',
    streamName: 'Microelectronics Engineering',
    year: '2024',
    team: 'Claire Dubois, Victor Chen',
    tags: ['Memory Design', 'CMOS', 'Reliability'],
    tools: ['NGSPICE', 'Layout Editor', 'Python Scripting'],
    summary:
      'Automated SRAM array generator comparing 6-transistor and 8-transistor memory cells against soft errors for CubeSat avionics.',
    description:
      'Built a parameterized Python layout and netlist generator to evaluate read/write noise margins and single-event upset resilience under simulated space radiation. Added dual-interlocked storage nodes in critical cache banks.',
    highlights: [
      'Improved Read Static Noise Margin by 42% using decoupled 8T read ports',
      'Generated custom 4 KB memory macro layouts in under 30 seconds',
      'Documented area vs. bit-error tradeoff curves for nanosatellite teams',
    ],
    svgTheme: 'silicon-grid',
  },

  // --- ELECTRONICS AND COMMUNICATION ENGINEERING (3) ---
  {
    id: 'ece-lora-mesh',
    title: 'Off-Grid Disaster Response LoRa Mesh Radio',
    streamId: 'electronics-communication',
    streamName: 'Electronics & Communication',
    year: '2025',
    team: 'Rami Haddad, Grace Okafor, Leo Vance',
    tags: ['Wireless', 'LoRa', 'RF Front-End'],
    tools: ['SX1262 Transceiver', 'Altium Designer', 'VNA', 'C++'],
    summary:
      'Long-range, solar-assisted multi-hop text and GPS beacon network for emergency teams operating where cellular towers are down.',
    description:
      'Engineered custom 915 MHz RF front-end PCBs with impedance-matched pi-networks and low-noise amplifiers, paired with a flood-aware TDMA mesh routing protocol. Field tests across wooded terrain achieved reliable multi-hop links beyond 9 kilometers.',
    highlights: [
      '9.4 km line-of-sight single-hop link verified with -132 dBm sensitivity',
      'Custom 4-layer RF PCB matched to 50 ohms (S11 < -18 dB on VNA)',
      '72-hour continuous operation per node on a pocket LiFePO4 pack',
    ],
    svgTheme: 'rf-wave',
  },
  {
    id: 'ece-sdr-weather',
    title: 'Software-Defined Radio Weather Satellite Station',
    streamId: 'electronics-communication',
    streamName: 'Electronics & Communication',
    year: '2025',
    team: 'Sofia Morales, Ethan Brooks',
    tags: ['SDR', 'DSP', 'Satellite'],
    tools: ['GNU Radio', 'RTL-SDR', 'QFH Antenna', 'Python DSP'],
    summary:
      'Automated ground station that tracks polar-orbiting weather satellites, demodulates VHF telemetry, and reconstructs live cloud imagery.',
    description:
      'Constructed a circularly polarized Quadrifilar Helix antenna tuned to 137 MHz and wrote a custom GNU Radio DSP pipeline featuring PLL carrier tracking, Doppler shift compensation, and AM/FM demodulation to decode crisp regional weather maps.',
    highlights: [
      'Captured clear 137 MHz APT satellite passes from horizon to horizon',
      'Real-time Doppler correction kept symbol lock down to 8° elevation',
      'Open-sourced antenna dimensions and DSP flowgraph for student clubs',
    ],
    svgTheme: 'rf-dish',
  },
  {
    id: 'ece-patch-antenna',
    title: '28 GHz Phased-Array Patch Antenna for 5G Labs',
    streamId: 'electronics-communication',
    streamName: 'Electronics & Communication',
    year: '2024',
    team: 'Nadia Karim, Owen Grant',
    tags: ['5G mmWave', 'Antennas', 'Electromagnetics'],
    tools: ['Ansys HFSS', 'Rogers RT/duroid', 'Anechoic Chamber'],
    summary:
      '4-element millimeter-wave microstrip phased array capable of electronically steering a high-gain beam without moving parts.',
    description:
      'Simulated and fabricated a compact 28 GHz microstrip array using corporate feed networks and quarter-wave transformers on low-loss Rogers substrate. Anechoic chamber sweeps confirmed ±32° beam steering with low sidelobe levels.',
    highlights: [
      'Measured 11.4 dBi peak realized gain at 28.0 GHz',
      'Electronic beam steering across ±32° with < 1.5 dB scan loss',
      'Close correlation (< 2% frequency shift) between HFSS and chamber measurements',
    ],
    svgTheme: 'rf-beam',
  },

  // --- COMPUTER ENGINEERING (3) ---
  {
    id: 'cmp-fpga-vision',
    title: 'FPGA Real-Time Edge Object Detector',
    streamId: 'computer',
    streamName: 'Computer Engineering',
    year: '2025',
    team: 'Daniel Kim, Chloe Bennett, Arjun Rao',
    tags: ['FPGA', 'Hardware Acceleration', 'Edge AI'],
    tools: ['Verilog', 'Xilinx Vivado', 'Zynq SoC', 'AXI-Stream'],
    summary:
      'Hardware-accelerated quantized neural network pipeline running 60 FPS camera inference on an FPGA without cloud connectivity.',
    description:
      'Partitioned image preprocessing and quantized 8-bit convolution engines directly into FPGA programmable logic connected via DMA and AXI-Stream buses to an embedded ARM core. Achieved deterministic sub-16 ms latency at under 3.5 watts.',
    highlights: [
      '60 frames-per-second inference at 640×480 resolution in real time',
      '8× speedup and 5× better energy efficiency vs. embedded CPU baseline',
      'Zero external cloud dependency—all weights stored in on-chip BRAM',
    ],
    svgTheme: 'comp-fpga',
  },
  {
    id: 'cmp-rtos-rover',
    title: 'Preemptive RTOS Autonomous Mapping Rover',
    streamId: 'computer',
    streamName: 'Computer Engineering',
    year: '2025',
    team: 'Zara Ibrahim, Liam O’Connor',
    tags: ['Embedded C', 'FreeRTOS', 'LiDAR'],
    tools: ['ARM Cortex-M4', 'FreeRTOS', 'C/C++', 'CAN Bus'],
    summary:
      'Multi-threaded embedded rover running deterministic sensor fusion, obstacle avoidance, and telemetry logging on a lightweight RTOS.',
    description:
      'Architected prioritized FreeRTOS tasks communicating over lock-free ring buffers and CAN bus frames. Dedicated interrupt service routines fuse wheel encoders, IMU orientation, and 2D LiDAR scans to map indoor corridors cleanly.',
    highlights: [
      'Hard real-time control loop jitter kept under 45 microseconds',
      'Zero deadline misses across 100-minute continuous endurance tests',
      'Live occupancy grid streamed over Wi-Fi to a browser visualizer',
    ],
    svgTheme: 'comp-bus',
  },
  {
    id: 'cmp-smart-gateway',
    title: 'Zero-Trust TLS Hardware IoT Gateway',
    streamId: 'computer',
    streamName: 'Computer Engineering',
    year: '2024',
    team: 'Hannah Cho, Marcus Wright',
    tags: ['Security', 'Embedded Linux', 'Networking'],
    tools: ['Yocto Linux', 'TPM 2.0', 'MQTT', 'Rust'],
    summary:
      'Secure campus sensor gateway using hardware cryptographic root-of-trust and memory-safe Rust services to protect building data.',
    description:
      'Built a custom embedded Linux image integrating a hardware Trusted Platform Module (TPM 2.0) for mutual TLS authentication and signed over-the-air firmware updates, eliminating hardcoded device credentials.',
    highlights: [
      'Private keys sealed inside TPM silicon—never exposed in RAM or flash',
      'Atomic A/B rootfs partitions enable automatic rollback on failed updates',
      'Handles 1,200+ encrypted sensor messages per second on dual-core ARM',
    ],
    svgTheme: 'comp-net',
  },

  // --- INDUSTRIAL CONTROL ENGINEERING (3) ---
  {
    id: 'ind-plc-sorting',
    title: 'Vision-Guided PLC Smart Sorting Cell',
    streamId: 'industrial-control',
    streamName: 'Industrial Control',
    year: '2025',
    team: 'Mateo Silva, Yuna Takahashi, Ben Harper',
    tags: ['PLC', 'Pneumatics', 'Factory Automation'],
    tools: ['Siemens TIA Portal', 'Structured Text', 'OPC-UA', 'OpenCV'],
    summary:
      'Automated conveyor station combining industrial PLC ladder/structured-text logic with optical inspection to sort defective parts.',
    description:
      'Integrated variable-frequency conveyor drives, photoelectric sensors, pneumatic diverter valves, and an overhead machine-vision camera via OPC-UA. Includes emergency-stop safety interlocks and an operator HMI touchscreen.',
    highlights: [
      'Sorted 48 items per minute with 99.3% defect-detection accuracy',
      'Full ISO-inspired E-stop safety interlock and fault diagnostic screen',
      'Live OEE (Overall Equipment Effectiveness) dashboard for operators',
    ],
    svgTheme: 'ctrl-plc',
  },
  {
    id: 'ind-inverted-pendulum',
    title: 'LQR & Adaptive Control Rotary Inverted Pendulum',
    streamId: 'industrial-control',
    streamName: 'Industrial Control',
    year: '2024',
    team: 'Sora Watanabe, Gabriel Rossi',
    tags: ['Modern Control', 'LQR', 'State Estimation'],
    tools: ['MATLAB/Simulink', 'Optical Encoders', 'BLDC Motor', 'C'],
    summary:
      'Precision electromechanical testbed demonstrating automated swing-up and disturbance-rejecting vertical stabilization.',
    description:
      'Derived full nonlinear Lagrangian dynamics for a rotary Furuta pendulum, designed an energy-based swing-up controller, and switched smoothly to a Linear Quadratic Regulator (LQR) with a Luenberger observer to balance the rod upright despite physical taps.',
    highlights: [
      'Autonomous swing-up to vertical stabilization in under 1.8 seconds',
      'Recovered from ±18° impulsive tap disturbances without dropping',
      'Adopted as a permanent demonstration rig for Control Systems I labs',
    ],
    svgTheme: 'ctrl-loop',
  },
  {
    id: 'ind-water-scada',
    title: 'Closed-Loop Water Treatment SCADA Simulator',
    streamId: 'industrial-control',
    streamName: 'Industrial Control',
    year: '2025',
    team: 'Fatima Zahra, Caleb Foster',
    tags: ['SCADA', 'PID Tuning', 'Process Control'],
    tools: ['Modbus TCP', 'Node-RED HMI', 'PID Loop', 'Flow Sensors'],
    summary:
      'Multi-tank fluid level, pH dosing, and turbidity control rig monitored through an industry-style SCADA supervisory console.',
    description:
      'Designed cascaded PID control loops across three interconnected process tanks with motorized proportional valves and ultrasonic level sensors. Built alarm management, historical trend logging, and bump-less manual-to-auto switching.',
    highlights: [
      'Maintained target tank levels within ±1.2 mm under sudden outflow steps',
      'Cascade control reduced pH overshoot by 64% versus single-loop PID',
      'Simulated sensor-failure alarms trigger safe automatic valve bypass',
    ],
    svgTheme: 'ctrl-scada',
  },
];
