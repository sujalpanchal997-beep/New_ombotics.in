export type PageRoute = 'home' | 'shop' | 'labs' | 'about' | 'contact' | 'product';

export const OMBOTICS_INFO = {
  monogram: 'OM',
  brand: 'OMBOTICS',
  tagline:
    'Engineering the future of robotics and automation — one kit, one workshop, one robot at a time.',
  heroSubtitle:
    'Ombotics delivers robotics kits, 3D printing, workshops, humanoid robotics, and full automation solutions across India.',
  phone: '+91 72249 96889',
  phoneRaw: '917224996889',
  email: 'sujalpanchal997@gmail.com',
  founded: '2024',
  domain: 'Robotics & Automation',
  reach: 'Pan-India',
  mode: 'B2C + B2B',
  founder: 'Sujal Panchal',
  coFounder: 'Aaditya Mulewa',
};

// Keep backwards-compatible export alias for modular components
export const NEXOBOT_INFO = {
  brand: OMBOTICS_INFO.brand,
  tagline: OMBOTICS_INFO.tagline,
  address: 'Pan-India Dispatch & Engineering Studio · India',
  phone: OMBOTICS_INFO.phone,
  phoneRaw: OMBOTICS_INFO.phoneRaw,
  email: OMBOTICS_INFO.email,
  hoursWeekday: 'Fastest Response on WhatsApp',
  hoursWeekend: 'Mon–Sun · Pan-India Support',
  registrations: ['Founded 2024', 'Robotics & Automation', 'Pan-India', 'B2C + B2B'],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${OMBOTICS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const HERO_METRICS = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '50+', label: 'Workshop Sessions' },
  { value: '1000+', label: 'Students Trained' },
  { value: '100+', label: 'Products in Catalog' },
];

export type ServiceIconKey =
  | 'kits'
  | 'printing'
  | 'workshops'
  | 'projects'
  | 'humanoid'
  | 'components'
  | 'automation';

export interface OmboticsService {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: ServiceIconKey;
  featured?: boolean;
}

export const OMBOTICS_SERVICES: OmboticsService[] = [
  {
    id: 'robotics-kits',
    index: '01',
    title: 'Robotics Kits',
    description:
      'Complete DIY robotics kits for students, hobbyists, and engineers. From beginner to advanced.',
    tags: ['DIY', 'Educational'],
    icon: 'kits',
    featured: true,
  },
  {
    id: '3d-printing',
    index: '02',
    title: '3D Printing',
    description:
      'Send your 3D file, we print and deliver. FDM and resin printing with multiple material options.',
    tags: ['FDM', 'Resin'],
    icon: 'printing',
  },
  {
    id: 'workshops',
    index: '03',
    title: 'Workshops',
    description:
      'Hands-on robotics and 3D printing workshops for schools, colleges, and corporate teams.',
    tags: ['Hands-On', 'Schools'],
    icon: 'workshops',
  },
  {
    id: 'ready-made-projects',
    index: '04',
    title: 'Ready-Made Projects',
    description:
      'Pre-built, tested robotics projects for exhibitions, competitions, and rapid prototyping.',
    tags: ['Pre-Built', 'Demo-Ready'],
    icon: 'projects',
  },
  {
    id: 'humanoid-robotics',
    index: '05',
    title: 'Humanoid Robotics',
    description:
      'Cutting-edge humanoid robot development and research solutions.',
    tags: ['R&D', 'AI'],
    icon: 'humanoid',
  },
  {
    id: 'electronic-components',
    index: '06',
    title: 'Electronic Components',
    description:
      'Sensors, microcontrollers, motors, modules and components for all your robotics projects.',
    tags: ['Sensors', 'MCU'],
    icon: 'components',
  },
  {
    id: 'automation-solutions',
    index: '07',
    title: 'Automation Solutions',
    description:
      'Industrial and home automation consulting, design, and deployment.',
    tags: ['Industrial', 'IoT'],
    icon: 'automation',
    featured: true,
  },
];

export const OMBOTICS_TEAM = [
  {
    initials: 'SP',
    role: 'Founder',
    name: 'Sujal Panchal',
    bio: "Robotics engineer and innovator driving Ombotics' vision of accessible, world-class automation.",
  },
  {
    initials: 'AM',
    role: 'Co-Founder',
    name: 'Aaditya Mulewa',
    bio: "Co-leading Ombotics' growth, partnerships, and cutting-edge robotics research initiatives.",
  },
];

export const OMBOTICS_SPECS = [
  { label: 'Founded', value: '2024' },
  { label: 'Domain', value: 'Robotics & Automation' },
  { label: 'Reach', value: 'Pan-India' },
  { label: 'Mode', value: 'B2C + B2B' },
];

export const IMAGES = {
  xyroKit: '/src/assets/images/nexobot_xyro_kit_1796540986907.jpg',
  woodenSolar: '/src/assets/images/nexobot_wooden_solar_kit_1796540986660.jpg',
  sensorsModules: '/src/assets/images/nexobot_sensors_modules_1796540987483.jpg',
  stemLabBanner: '/src/assets/images/nexobot_stem_lab_banner_1796540987692.jpg',
  roboticsKit: '/src/assets/images/product_robotics_kit_1796540680513.jpg',
  componentsMcu: '/src/assets/images/product_components_mcu_1796540681222.jpg',
  printing3d: '/src/assets/images/product_3d_printing_1796540680287.jpg',
  roboticArm: '/src/assets/images/hero_robotic_arm_1796540679049.jpg',
  workshopLab: '/src/assets/images/workshop_robotics_lab_1796540680032.jpg',
};

export type ShopCategory =
  | 'All Products'
  | 'Robotics Kits'
  | 'Ready-Made Projects'
  | '3D Printing'
  | 'Development Boards'
  | 'Sensors & Modules'
  | 'Motors & Drivers'
  | 'Mechanical & Tools';

export const SHOP_CATEGORIES: ShopCategory[] = [
  'All Products',
  'Robotics Kits',
  'Ready-Made Projects',
  '3D Printing',
  'Development Boards',
  'Sensors & Modules',
  'Motors & Drivers',
  'Mechanical & Tools',
];

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

export interface ProductVariant {
  label: string;
  priceDelta: number;
}

export interface ShopProduct {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ShopCategory, 'All Products'>;
  price: number;
  mrp: number;
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  shortDesc: string;
  fullDesc: string;
  specs: { label: string; value: string }[];
  boxContents: string[];
  variants?: ProductVariant[];
  image?: string;
  svgSchematic?:
    | 'chassis'
    | 'wire-stripper'
    | 'ic-555'
    | 'solar-tracker'
    | 'solar-microgrid';
  createdOrder: number;
}

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'om-smart-rover-pro',
    sku: 'OMB-KIT-PRO',
    name: 'Ombotics Autonomous Rover Pro Kit',
    category: 'Robotics Kits',
    price: 2999,
    mrp: 4499,
    inStock: true,
    isFeatured: true,
    isNew: true,
    shortDesc:
      'Pre-mapped Arduino robotics learning platform supporting obstacle avoidance, Bluetooth & line tracking.',
    fullDesc:
      'Engineered by Ombotics for students, hobbyists, and college engineering teams. Combines a modular plug-and-play controller deck with ultrasonic ranging, dual motors, and rechargeable Li-Ion power.',
    specs: [
      { label: 'Controller', value: 'Arduino-Compatible Pre-Mapped Deck' },
      { label: 'Projects Supported', value: '30+ Guided Builds' },
      { label: 'Assembly', value: 'Zero Soldering · Modular Connectors' },
      { label: 'Power', value: '7.4V 1800mAh Rechargeable Li-Ion Pack' },
    ],
    boxContents: [
      'Ombotics Rover Chassis & Pre-Mapped Controller',
      'HC-SR04 Ultrasonic Sensor + Mounting Bracket',
      '4x High-Torque Gear Motors & Rubber Wheels',
      '7.4V Rechargeable Battery + USB Programming Cable',
    ],
    variants: [
      { label: 'Single Builder Kit', priceDelta: 0 },
      { label: 'Team Duo Pack (2 Kits)', priceDelta: 2700 },
    ],
    image: IMAGES.xyroKit,
    createdOrder: 20,
  },
  {
    id: 'solar-dual-axis-tracker',
    sku: 'OMB-PRJ-TRK2',
    name: 'Dual-Axis Sun Tracking Array DIY Kit',
    category: 'Ready-Made Projects',
    price: 3499,
    mrp: 5299,
    inStock: true,
    isFeatured: true,
    isNew: true,
    shortDesc:
      '4-quadrant LDR sun-tracking photovoltaic array with dual metal-gear servos and Arduino controller.',
    fullDesc:
      'Build a working scale model of utility-grade solar trackers. Four quadrant light-dependent resistors measure solar angle in real time, actuating azimuth and elevation servos to maximize photovoltaic output.',
    specs: [
      { label: 'Tracking Axes', value: '2-Axis Azimuth & Elevation' },
      { label: 'Solar Panel', value: '6V 5W Monocrystalline Silicon' },
      { label: 'Actuators', value: '2x MG996R Metal-Gear Servos' },
      { label: 'Sensors', value: '4-Quadrant LDR Optical Array' },
    ],
    boxContents: [
      '6V 5W Monocrystalline Solar Panel',
      'Pan-Tilt Gimbal Bracket + 2x Metal-Gear Servos',
      '4x LDR Sensor Modules + Arduino Uno R3',
      'Voltage Readout Module & Jumper Harness',
    ],
    variants: [
      { label: 'Single Tracker Unit', priceDelta: 0 },
      { label: 'Workshop Pack (3 Trackers)', priceDelta: 6500 },
    ],
    svgSchematic: 'solar-tracker',
    createdOrder: 19,
  },
  {
    id: 'solar-microgrid-iot',
    sku: 'OMB-PRJ-MGD3',
    name: 'IoT Inverter & Smart Telemetry Monitor Kit',
    category: 'Ready-Made Projects',
    price: 2899,
    mrp: 4299,
    inStock: true,
    isNew: true,
    shortDesc:
      'ESP32 Wi-Fi telemetry station with MPPT charging, INA219 power sensing, and OLED readout.',
    fullDesc:
      'Engineered for renewable energy and smart IoT automation projects. Logs panel voltage, load current, battery state-of-charge, and real-time wattage over Wi-Fi while displaying live telemetry.',
    specs: [
      { label: 'Telemetry MCU', value: 'ESP32 Dual-Core Wi-Fi / BLE' },
      { label: 'Power Sensor', value: 'INA219 Bidirectional I2C Monitor' },
      { label: 'Charge Stage', value: 'MPPT Solar Li-Ion Controller' },
      { label: 'Display', value: '0.96" I2C OLED Dashboard' },
    ],
    boxContents: [
      'ESP32 Development Board + INA219 Sensor',
      'MPPT Charger + Li-Ion Cell Holder',
      'OLED Display + 5V Panel + Enclosure',
    ],
    svgSchematic: 'solar-microgrid',
    createdOrder: 18,
  },
  {
    id: 'solar-inspection-rover',
    sku: 'OMB-KIT-RVR4',
    name: 'Autonomous 4WD Inspection Rover Kit',
    category: 'Robotics Kits',
    price: 4499,
    mrp: 6999,
    inStock: true,
    isNew: true,
    shortDesc:
      'Solar-deck autonomous corridor patrol rover with ultrasonic navigation and irradiance sensor mast.',
    fullDesc:
      'Model autonomous solar-park maintenance robotics. Features a top-mounted photovoltaic charging deck, 4WD gear drive, ultrasonic obstacle avoidance, and ambient temperature/irradiance logging.',
    specs: [
      { label: 'Drive', value: '4WD High-Torque Geared Chassis' },
      { label: 'Charging', value: 'Onboard Rooftop Solar Deck' },
      { label: 'Navigation', value: 'HC-SR04 Ultrasonic + IR Line Track' },
      { label: 'Telemetry', value: 'Temperature & Light Intensity Mast' },
    ],
    boxContents: [
      '4WD Inspection Rover Chassis + Rooftop Solar Panel',
      'Arduino Controller + L298N Dual Motor Driver',
      'Ultrasonic + Light/Temp Sensor Mast + Battery Pack',
    ],
    image: IMAGES.roboticsKit,
    createdOrder: 17,
  },
  {
    id: 'ombotics-starter-kit',
    sku: 'OMB-KIT-CORE',
    name: 'Ombotics Beginner Robotics & Sensor Kit',
    category: 'Robotics Kits',
    price: 999,
    mrp: 1999,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'Beginner-friendly Arduino Uno SMD electronics starter kit with breadboard, jumper wires, and sensors.',
    fullDesc:
      'Designed for students taking their first step into robotics and embedded electronics. Includes an Arduino Uno SMD board, solderless breadboard, LEDs, push buttons, buzzer, and starter projects.',
    specs: [
      { label: 'Level', value: 'Beginner' },
      { label: 'Microcontroller', value: 'Arduino Uno R3 SMD' },
      { label: 'Components', value: '65+ Electronic Parts' },
      { label: 'Audience', value: 'Students, Hobbyists & Makers' },
    ],
    boxContents: [
      'Arduino Uno R3 SMD + USB Cable',
      '400-Point Solderless Breadboard',
      '40-Pin Male-to-Male & Male-to-Female Jumper Wires',
      'RGB LEDs, Active Buzzer, Push Buttons & Resistor Pack',
    ],
    image: IMAGES.componentsMcu,
    createdOrder: 15,
  },
  {
    id: 'ombotics-6dof-arm',
    sku: 'OMB-PRJ-6DOF',
    name: '6-DOF Articulated Robotic Arm (Demo-Ready)',
    category: 'Ready-Made Projects',
    price: 7999,
    mrp: 11499,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'Pre-built, tested 6-axis articulated manipulator arm for exhibitions, competitions, and rapid prototyping.',
    fullDesc:
      'Factory-assembled and calibrated by Ombotics for engineering exhibitions, industrial automation demos, and kinematics research. Ships ready for pick-and-place programming.',
    specs: [
      { label: 'Degrees of Freedom', value: '6 Axes + Parallel Gripper' },
      { label: 'Actuators', value: 'Metal-Gear High-Torque Servos' },
      { label: 'Frame', value: 'Brushed Anodized Aluminum' },
      { label: 'Status', value: 'Pre-Built · Demo-Ready' },
    ],
    boxContents: [
      'Assembled 6-Axis Aluminum Robotic Arm',
      '6x Metal-Gear Servo Motors + Controller Shield',
      'Power Supply & Sample Kinematics Code',
    ],
    image: IMAGES.roboticArm,
    createdOrder: 14,
  },
  {
    id: 'ombotics-fdm-resin-print',
    sku: 'OMB-3DP-CST',
    name: 'Custom FDM & Resin 3D Printing Service',
    category: '3D Printing',
    price: 899,
    mrp: 1499,
    inStock: true,
    shortDesc:
      'Send your 3D STL/STEP file, we print and deliver in PLA, Carbon-CF, PETG, or high-detail Resin.',
    fullDesc:
      'High-tolerance FDM and SLA resin 3D printing for robot grippers, planetary gearboxes, drone frames, and custom enclosures across India.',
    specs: [
      { label: 'Processes', value: 'FDM & SLA Resin' },
      { label: 'Materials', value: 'PLA+ · PETG · Carbon-CF · Tough Resin' },
      { label: 'Layer Resolution', value: '0.05 mm – 0.20 mm' },
      { label: 'Dispatch', value: 'Pan-India Delivery' },
    ],
    boxContents: [
      'Custom 3D Printed Mechanical Parts',
      'Support Removal & Dimensional QC Check',
    ],
    image: IMAGES.printing3d,
    createdOrder: 13,
  },
  {
    id: 'diy-ultrasonic-display',
    sku: 'OMB-PRJ-UDS',
    name: 'Ready-Made Ultrasonic Distance Display System',
    category: 'Ready-Made Projects',
    price: 1249,
    mrp: 2000,
    inStock: true,
    shortDesc:
      'Pre-tested Arduino Nano ultrasonic rangefinder project with live 16x2 I2C LCD readout.',
    fullDesc:
      'Demo-ready science exhibition and engineering mini-project that measures object distances from 2 cm to 400 cm and prints live readings onto a backlit LCD.',
    specs: [
      { label: 'Range', value: '2 cm – 400 cm (±3 mm)' },
      { label: 'Display', value: '16x2 Blue Backlit LCD + I2C' },
      { label: 'Controller', value: 'Arduino Nano Included' },
      { label: 'Code Included', value: 'Pre-Tested Arduino Sketch' },
    ],
    boxContents: [
      'Arduino Nano + Mini USB Cable',
      'HC-SR04 Ultrasonic Sensor + 16x2 I2C LCD',
      'Mini Breadboard & Jumper Wires',
    ],
    image: IMAGES.sensorsModules,
    createdOrder: 12,
  },
  {
    id: 'wooden-mini-solar-car',
    sku: 'OMB-KIT-CAR1',
    name: 'Mini Solar Car — Wooden STEM DIY Kit',
    category: 'Robotics Kits',
    price: 299,
    mrp: 499,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'Laser-cut interlocking wooden solar car teaching photovoltaic energy and gear transmission.',
    fullDesc:
      'Snap-fit precision laser-cut kit ideal for school workshops. Students assemble the axle, gear drive, and 5V solar panel with zero soldering.',
    specs: [
      { label: 'Material', value: '3mm Precision Laser-Cut Wood' },
      { label: 'Power Source', value: '5V Solar Photovoltaic Panel' },
      { label: 'Drive', value: 'DC Motor + Spur Gear Train' },
    ],
    boxContents: [
      'Pre-Cut Wooden Chassis Panels',
      'Solar Panel + Pre-Wired DC Motor + Wheels',
    ],
    variants: [
      { label: 'Single Kit', priceDelta: 0 },
      { label: 'Workshop Pack (10 Kits)', priceDelta: 2400 },
    ],
    image: IMAGES.woodenSolar,
    createdOrder: 10,
  },
  {
    id: 'arduino-nano-v3',
    sku: 'OMB-BRD-NANO',
    name: 'Arduino Nano V3.0 (ATmega328P)',
    category: 'Development Boards',
    price: 210,
    mrp: 300,
    inStock: true,
    shortDesc:
      'Compact breadboard-friendly ATmega328P microcontroller board with Mini-USB programming interface.',
    fullDesc:
      'The workhorse compact MCU for robotics controllers, wearable electronics, and sensor nodes.',
    specs: [
      { label: 'MCU', value: 'ATmega328P (5V / 16 MHz)' },
      { label: 'Flash Memory', value: '32 KB' },
      { label: 'Digital / Analog', value: '14 Digital I/O · 8 Analog In' },
    ],
    boxContents: ['1x Arduino Nano V3.0 Board'],
    image: IMAGES.sensorsModules,
    createdOrder: 8,
  },
  {
    id: 'hc-sr04-ultrasonic',
    sku: 'OMB-SNS-SR04',
    name: 'HC-SR04 Ultrasonic Distance Sensor',
    category: 'Sensors & Modules',
    price: 90,
    mrp: 150,
    inStock: true,
    shortDesc:
      'Non-contact 40 kHz sonar distance measurement module (2 cm to 400 cm) for autonomous robots.',
    fullDesc:
      'Industry-standard 4-pin ultrasonic transceiver providing reliable obstacle detection and ranging.',
    specs: [
      { label: 'Operating Voltage', value: '5V DC' },
      { label: 'Measuring Range', value: '2 cm – 400 cm' },
      { label: 'Resolution', value: '0.3 cm' },
    ],
    boxContents: ['1x HC-SR04 Ultrasonic Sensor Module'],
    image: IMAGES.sensorsModules,
    createdOrder: 7,
  },
  {
    id: 'l298n-motor-driver',
    sku: 'OMB-DRV-L298',
    name: 'L298N Dual H-Bridge Motor Driver',
    category: 'Motors & Drivers',
    price: 149,
    mrp: 250,
    inStock: true,
    shortDesc:
      'High-power dual DC / stepper motor driver module supporting up to 2A per channel and 5V–35V drive.',
    fullDesc:
      'Features large aluminum heatsink, onboard 5V regulator, and screw terminals for DC and stepper motors.',
    specs: [
      { label: 'Driver IC', value: 'ST L298N Dual Full-Bridge' },
      { label: 'Drive Voltage', value: '5V – 35V DC' },
      { label: 'Peak Current', value: '2A per Channel' },
    ],
    boxContents: ['1x L298N Motor Driver Module'],
    image: IMAGES.sensorsModules,
    createdOrder: 5,
  },
  {
    id: 'metal-chassis-2wd',
    sku: 'OMB-MCH-2WD',
    name: 'Metal Chassis (2-Wheel Drive Frame)',
    category: 'Mechanical & Tools',
    price: 110,
    mrp: 200,
    inStock: true,
    shortDesc:
      'Rigid powder-coated steel 2WD robot chassis with pre-drilled slots for BO motors, Uno & sensors.',
    fullDesc:
      'Durable sheet-metal platform engineered for student robotics competitions and prototypes.',
    specs: [
      { label: 'Material', value: '1.5mm Powder-Coated Steel' },
      { label: 'Finish', value: 'Matte Industrial Black' },
    ],
    boxContents: ['1x 2WD Metal Robot Chassis Plate'],
    svgSchematic: 'chassis',
    createdOrder: 3,
  },
  {
    id: 'wire-stripper-tool',
    sku: 'OMB-TLS-STRP',
    name: 'Wire Stripper & Precision Cutter Tool',
    category: 'Mechanical & Tools',
    price: 80,
    mrp: 200,
    inStock: true,
    shortDesc:
      'Compact spring-return wire stripper and flush cutter for clean hookup wire preparation.',
    fullDesc:
      'Essential electronics workbench tool with calibrated stripping notches and insulated non-slip grips.',
    specs: [
      { label: 'Wire Gauge', value: '10 – 24 AWG' },
      { label: 'Blade Material', value: 'Hardened Carbon Steel' },
    ],
    boxContents: ['1x Wire Stripper & Cutter Tool'],
    svgSchematic: 'wire-stripper',
    createdOrder: 2,
  },
];

export const WORKSHOP_PROGRAMS = [
  {
    id: 'school-college',
    index: '01',
    title: 'School & College Programs',
    format: 'Grades 6–12 & Undergrads',
    description: 'Curriculum-aligned robotics for grades 6–12 and undergrads',
  },
  {
    id: 'corporate-training',
    index: '02',
    title: 'Corporate Training',
    format: 'Teams & Enterprises',
    description: 'Automation and IoT workshops for teams and enterprises',
  },
  {
    id: 'weekend-bootcamps',
    index: '03',
    title: 'Weekend Bootcamps',
    format: '1–2 Day Intensive',
    description: 'Intensive 1–2 day sessions open to all skill levels',
  },
];

export const LAB_PACKAGES = [
  {
    id: 'school-robotics-lab',
    code: 'WRK-01',
    title: 'School & College Programs',
    audience: 'Grades 6–12 & Undergrads',
    description:
      'Curriculum-aligned hands-on robotics and 3D printing sessions tailored to school and engineering college syllabi.',
    highlights: [
      'Complete DIY robotics kits provided per student team',
      'Basic electronics to autonomous robot assembly',
      'Dedicated mentor guidance & completion certificates',
    ],
  },
  {
    id: 'corporate-automation',
    code: 'WRK-02',
    title: 'Corporate Training',
    audience: 'Teams & Enterprises',
    description:
      'Practical industrial automation, IoT telemetry, and rapid prototyping workshops for engineering and R&D teams.',
    highlights: [
      'Custom IoT & PLC/microcontroller automation modules',
      'FDM & resin 3D printing design-for-manufacturing workflow',
      'On-site or remote live lab delivery across India',
    ],
  },
  {
    id: 'weekend-bootcamp',
    code: 'WRK-03',
    title: 'Weekend Bootcamps',
    audience: 'All Skill Levels',
    description:
      'Intensive 1–2 day build sprints where makers, hobbyists, and beginners assemble and program a functional robot.',
    highlights: [
      'Zero prior coding or electronics experience required',
      'Take-home hardware kit & source code templates',
      '50+ workshop sessions conducted · 1000+ students trained',
    ],
  },
];
