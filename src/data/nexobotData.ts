
export type PageRoute =
  | 'home'
  | 'shop'
  | 'labs'
  | 'about'
  | 'contact'
  | 'product';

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
};

// Backwards-compatible export alias
export const NEXOBOT_INFO = {
  brand: OMBOTICS_INFO.brand,
  tagline: OMBOTICS_INFO.tagline,
  address: 'Pan-India Dispatch & Engineering Studio · India',
  phone: OMBOTICS_INFO.phone,
  phoneRaw: OMBOTICS_INFO.phoneRaw,
  email: OMBOTICS_INFO.email,
  hoursWeekday: 'Fastest Response on WhatsApp',
  hoursWeekend: 'Mon–Sun · Pan-India Support',
  registrations: [
    'Founded 2024',
    'Robotics & Automation',
    'Pan-India',
    'B2C + B2B',
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${OMBOTICS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

// HERO METRICS
export const HERO_METRICS = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '50+', label: 'Workshop Sessions' },
  { value: '1000+', label: 'Students Trained' },
  { value: '100+', label: 'Products in Catalog' },
];

// SERVICES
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

// TEAM
export const OMBOTICS_TEAM = [
  {
    initials: 'SP',
    role: 'Founder',
    name: 'Sujal Panchal',
    bio: "Robotics engineer and innovator driving Ombotics' vision of accessible, world-class automation.",
  },
];

// COMPANY SPECIFICATIONS
export const OMBOTICS_SPECS = [
  { label: 'Founded', value: '2024' },
  { label: 'Domain', value: 'Robotics & Automation' },
  { label: 'Reach', value: 'Pan-India' },
  { label: 'Mode', value: 'B2C + B2B' },
];

// IMAGE PATHS
// Check that every filename exists in your images folder.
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

  Arduinouno: '/src/assets/images/arduinosmd.avif',
  esp8266: '/src/assets/images/esp8266.jpg',
  esp32: '/src/assets/images/esp32.jpg',
  arduinonano: '/src/assets/images/arduinonano.webp',
  stm32: '/src/assets/images/stm32.webp',

  DHT11: '/src/assets/images/DHT11.webp',
  Ultrasonic: '/src/assets/images/ultrasonic.webp',
  Irsensor: '/src/assets/images/irsensor.webp',
  relay1ch: '/src/assets/images/relay1ch.webp',
  soilsensor: '/src/assets/images/soilsensor.webp',
  pirsensor: '/src/assets/images/pir.webp',
  voltagesensor: '/src/assets/images/voltagesensor.webp',

  oled096: '/src/assets/images/0.96oled.webp',
  oled13: '/src/assets/images/1.3oled.webp',
  currentsensor: '/src/assets/images/currentsensor.webp',
  ultrasonicdistanceproject: 'src/assets/images/ultrasonicdistanceproject.webp',
  bambulab: 'src/assets/images/bambulaba1.jpg',
};

// SHOP CATEGORIES
export type ShopCategory =
  | 'All Products'
  | 'Robotics Kits'
  | 'Ready-Made Projects'
  | '3D Printing'
  | 'Development Boards'
  | 'Sensors & Modules';

export const SHOP_CATEGORIES: ShopCategory[] = [
  'All Products',
  'Robotics Kits',
  'Ready-Made Projects',
  '3D Printing',
  'Development Boards',
  'Sensors & Modules',
];

export type SortOption =
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc';

// PRODUCT TYPES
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

// PRICE FORMATTER
export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// SHOP PRODUCTS
export const SHOP_PRODUCTS: ShopProduct[] = [
  // ==========================================
  // ROBOTICS KITS
  // ==========================================

  {
    id: 'ombotics-first-step-kit',
    sku: 'OMB-KIT-FIRST',
    name: 'OM BOTICS First Step Robotics Kit',
    category: 'Robotics Kits',
    price: 999,
    mrp: 999,
    inStock: true,
    isFeatured: true,
    isNew: true,
    shortDesc:
      'Beginner-friendly electronics and robotics kit for learning Arduino basics and building your first robot.',
    fullDesc:
      'A starter learning kit for school students and beginners. Indicative price; final contents and availability should be confirmed before ordering.',
    specs: [
      { label: 'Level', value: 'Beginner' },
      { label: 'Controller', value: 'Arduino Nano compatible' },
      {
        label: 'Learning',
        value: 'Basic electronics, sensors and motor control',
      },
      { label: 'Support', value: 'Project guidance' },
    ],
    boxContents: [
      'Controller board and USB cable',
      'IR sensors',
      'BO motors and wheels',
      'Motor driver',
      'Chassis, jumper wires and basic accessories',
    ],
    image: IMAGES.roboticsKit,
    createdOrder: 21,
  },

  {
    id: 'ombotics-line-follower-kit',
    sku: 'OMB-KIT-LF',
    name: 'Line Follower Robot Kit',
    category: 'Robotics Kits',
    price: 799,
    mrp: 799,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'Build a robot that follows a black line using infrared sensors.',
    fullDesc:
      'An educational line follower kit for learning sensor calibration, motor-driver wiring and basic robot control. Price is an indicative estimate and depends on the final sensor and chassis configuration.',
    specs: [
      { label: 'Robot type', value: '2-wheel drive line follower' },
      { label: 'Sensors', value: 'IR line detection sensors' },
      { label: 'Controller', value: 'Arduino-compatible controller' },
      { label: 'Level', value: 'Beginner to intermediate' },
    ],
    boxContents: [
      'Robot chassis',
      'BO motors and wheels',
      'IR sensor array',
      'Motor driver and connecting wires',
    ],
    image: IMAGES.xyroKit,
    createdOrder: 20,
  },

  {
    id: 'ombotics-wifi-car-kit',
    sku: 'OMB-KIT-WIFICAR',
    name: 'WiFi Controlled Robot Car Kit',
    category: 'Robotics Kits',
    price: 1499,
    mrp: 1499,
    inStock: true,
    isNew: true,
    shortDesc:
      'A mobile-controlled robot car for learning WiFi, IoT and motor control.',
    fullDesc:
      'A WiFi robot car learning platform. The final controller, battery and chassis configuration can change the price; confirm the exact build before purchase.',
    specs: [
      { label: 'Control', value: 'WiFi over local network' },
      {
        label: 'Controller',
        value: 'ESP8266 / ESP32 (configuration dependent)',
      },
      { label: 'Drive', value: 'Four-wheel or two-wheel configuration' },
      { label: 'Level', value: 'Beginner to intermediate' },
    ],
    boxContents: [
      'Robot chassis and motors',
      'WiFi controller board',
      'Motor driver',
      'Wheels, wiring and battery holder',
    ],
    image: IMAGES.roboticsKit,
    createdOrder: 19,
  },

  {
    id: 'ombotics-robo-race-bot',
    sku: 'OMB-KIT-RACE',
    name: 'Robo Race Competition Bot',
    category: 'Robotics Kits',
    price: 5999,
    mrp: 5999,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'Competition-oriented robot platform with a configurable drive system and sturdy chassis.',
    fullDesc:
      'A competition-level robot build for school and college events. Listed price is a starting estimate only; motor torque, battery, driver and chassis requirements must be finalized for the competition rules.',
    specs: [
      { label: 'Use', value: 'Robo race competitions' },
      { label: 'Drive', value: 'Configurable high-torque drive' },
      {
        label: 'Chassis',
        value: 'Competition-ready frame (configuration dependent)',
      },
      {
        label: 'Quote',
        value: 'Final price after requirement review',
      },
    ],
    boxContents: [
      'Configured robot chassis',
      'Drive motors and wheels',
      'Motor driver and controller',
      'Battery and wiring (final build dependent)',
    ],
    image: IMAGES.roboticArm,
    createdOrder: 18,
  },

  // ==========================================
  // READY-MADE PROJECTS
  // ==========================================

  {
    id: 'ombotics-ultrasonic-distance-project',
    sku: 'OMB-PRJ-ULTRA',
    name: 'Ready-Made Ultrasonic Distance Project',
    category: 'Ready-Made Projects',
    price: 1249,
    mrp: 1249,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'A ready-to-demonstrate distance measurement project using an ultrasonic sensor.',
    fullDesc:
      'A pre-assembled educational project for demonstrations and science exhibitions. Display and controller configuration can be customized.',
    specs: [
      { label: 'Sensor', value: 'HC-SR04 ultrasonic module' },
      { label: 'Typical range', value: '2–400 cm (module specification)' },
      { label: 'Controller', value: 'Arduino-compatible board' },
      { label: 'Use', value: 'Science exhibition and learning' },
    ],
    boxContents: [
      'Assembled distance measurement project',
      'Ultrasonic sensor',
      'Controller and wiring',
      'Basic usage instructions',
    ],
    image: IMAGES.sensorsModules,
    createdOrder: 17,
  },

  // ==========================================
  // 3D PRINTING
  // ==========================================

  {
    id: 'ombotics-3d-printing-service',
    sku: 'OMB-3DP-PLA',
    name: '3D Printing Service — PLA (₹4/gram)',
    category: '3D Printing',
    price: 4,
    mrp: 4,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'Custom FDM 3D printing starting at ₹4 per gram. Share your STL or 3MF file for a quote.',
    fullDesc:
      'Custom 3D printing service using the Bambu Lab A1. Starting rate shown is ₹4/gram for standard PLA jobs. Final quote may vary with material, print time, supports, infill, finishing and design complexity. Confirm the quote before placing an order.',
    specs: [
      { label: 'Printer', value: 'Bambu Lab A1' },
      { label: 'Process', value: 'FDM 3D printing' },
      { label: 'Starting rate', value: '₹4 per gram' },
      { label: 'File formats', value: 'STL / 3MF preferred' },
    ],
    boxContents: [
      '3D printed part as per approved file',
      'Basic support removal',
      'Order weight and print details',
    ],
    image: IMAGES.bambulaba1,
    createdOrder: 16,
  },

  // ==========================================
  // DEVELOPMENT BOARDS
  // ==========================================

  {
    id: 'ombotics-arduino-uno-smd',
    sku: 'OMB-DEV-UNO-SMD',
    name: 'Arduino UNO R3 SMD Board',
    category: 'Development Boards',
    price: 230,
    mrp: 899,
    inStock: true,
    shortDesc:
      'ATmega328P development board for Arduino learning, robotics and embedded projects.',
    fullDesc:
      'UNO-format microcontroller board. Confirm USB interface and exact board revision before ordering.',
    specs: [
      { label: 'MCU', value: 'ATmega328P' },
      { label: 'Logic', value: '5V' },
      { label: 'Clock', value: '16 MHz' },
      {
        label: 'I/O',
        value: '14 digital, 6 analog (UNO layout)',
      },
    ],
    boxContents: ['1x Arduino UNO R3 SMD-compatible board'],
    image: IMAGES.Arduinouno,
    createdOrder: 15,
  },

  {
    id: 'ombotics-esp8266-nodemcu',
    sku: 'OMB-DEV-ESP8266',
    name: 'ESP8266 NodeMCU Development Board',
    category: 'Development Boards',
    price: 280,
    mrp: 599,
    inStock: true,
    shortDesc:
      'WiFi-enabled microcontroller board for IoT and web-controlled projects.',
    fullDesc:
      'NodeMCU ESP8266 board for wireless sensor nodes, web servers and basic IoT prototypes.',
    specs: [
      { label: 'MCU', value: 'ESP8266' },
      { label: 'Wireless', value: '2.4 GHz WiFi' },
      { label: 'Logic', value: '3.3V' },
      { label: 'Use', value: 'IoT and web control' },
    ],
    boxContents: ['1x ESP8266 NodeMCU board'],
    image: IMAGES.esp8266,
    createdOrder: 14,
  },

  {
    id: 'ombotics-esp32-devkit',
    sku: 'OMB-DEV-ESP32',
    name: 'ESP32 DevKit Development Board',
    category: 'Development Boards',
    price: 450,
    mrp: 700,
    inStock: true,
    isFeatured: true,
    shortDesc:
      'WiFi and Bluetooth microcontroller board for robotics and IoT applications.',
    fullDesc:
      'ESP32-WROOM-32 DevKit-style board. Exact pin count and USB interface depend on board revision.',
    specs: [
      { label: 'Module', value: 'ESP32-WROOM-32' },
      { label: 'Wireless', value: 'WiFi + Bluetooth' },
      { label: 'Logic', value: '3.3V' },
      { label: 'Use', value: 'IoT and robotics' },
    ],
    boxContents: ['1x ESP32 DevKit board'],
    image: IMAGES.esp32,
    createdOrder: 13,
  },

  {
    id: 'ombotics-arduino-nano',
    sku: 'OMB-DEV-NANO',
    name: 'Arduino Nano V3.0 Board',
    category: 'Development Boards',
    price: 200,
    mrp: 300,
    inStock: true,
    shortDesc:
      'Compact ATmega328P board suitable for breadboard-based robotics projects.',
    fullDesc:
      'Nano V3.0-style ATmega328P board. USB connector type may vary by batch; confirm before ordering.',
    specs: [
      { label: 'MCU', value: 'ATmega328P' },
      { label: 'Logic', value: '5V' },
      { label: 'Clock', value: '16 MHz' },
      {
        label: 'I/O',
        value: '14 digital, 8 analog (typical Nano layout)',
      },
    ],
    boxContents: ['1x Arduino Nano V3.0-compatible board'],
    image: IMAGES.arduinonano,
    createdOrder: 12,
  },

  {
    id: 'ombotics-stm32-board',
    sku: 'OMB-DEV-STM32',
    name: 'STM32 Development Board',
    category: 'Development Boards',
    price: 450,
    mrp: 950,
    inStock: false,
    shortDesc:
      '32-bit ARM microcontroller development board for embedded systems learning.',
    fullDesc:
      'Indicative price for a basic STM32 development board. Exact STM32 family, board model and pinout must be confirmed before purchase.',
    specs: [
      { label: 'Platform', value: 'STM32 ARM Cortex-M family' },
      {
        label: 'Logic',
        value: 'Board-dependent, commonly 3.3V',
      },
      { label: 'Programming', value: 'Model-dependent' },
      { label: 'Use', value: 'Embedded systems' },
    ],
    boxContents: [
      '1x STM32 development board (model to be confirmed)',
    ],
    image: IMAGES.stm32,
    createdOrder: 11,
  },

  // ==========================================
  // SENSORS & MODULES
  // ==========================================

  {
    id: 'ombotics-dht11',
    sku: 'OMB-SNS-DHT11',
    name: 'DHT11 Temperature & Humidity Sensor',
    category: 'Sensors & Modules',
    price: 60,
    mrp: 60,
    inStock: true,
    shortDesc:
      'Basic digital temperature and humidity sensor module for weather and IoT projects.',
    fullDesc:
      'DHT11 sensor module. Readings and accuracy are suitable for basic learning and non-critical monitoring.',
    specs: [
      { label: 'Supply', value: '3–5V (module dependent)' },
      { label: 'Measures', value: 'Temperature and humidity' },
      { label: 'Interface', value: 'Single-wire digital' },
    ],
    boxContents: ['1x DHT11 sensor module'],
    image: IMAGES.DHT11,
    createdOrder: 10,
  },

  {
    id: 'ombotics-hcsr04',
    sku: 'OMB-SNS-HCSR04',
    name: 'HC-SR04 Ultrasonic Sensor',
    category: 'Sensors & Modules',
    price: 100,
    mrp: 100,
    inStock: true,
    shortDesc:
      'Ultrasonic distance sensor for obstacle detection and ranging projects.',
    fullDesc:
      'Common HC-SR04 module. Typical stated range is approximately 2–400 cm; actual readings depend on target and environment.',
    specs: [
      { label: 'Supply', value: '5V' },
      { label: 'Range', value: 'Approx. 2–400 cm' },
      { label: 'Interface', value: 'TRIG / ECHO' },
    ],
    boxContents: ['1x HC-SR04 ultrasonic module'],
    image: IMAGES.Ultrasonic,
    createdOrder: 9,
  },

  {
    id: 'ombotics-ir-sensor',
    sku: 'OMB-SNS-IR',
    name: 'IR Obstacle / Line Sensor Module',
    category: 'Sensors & Modules',
    price: 30,
    mrp: 30,
    inStock: true,
    shortDesc:
      'Infrared detection module for line follower and obstacle sensing experiments.',
    fullDesc:
      'FC-51-style IR module. Detection distance and sensitivity depend on adjustment and surface conditions.',
    specs: [
      { label: 'Supply', value: '3.3–5V (module dependent)' },
      { label: 'Output', value: 'Digital' },
      {
        label: 'Adjustment',
        value: 'On-board potentiometer (model dependent)',
      },
    ],
    boxContents: ['1x IR sensor module'],
    image: IMAGES.Irsensor,
    createdOrder: 8,
  },

  {
    id: 'ombotics-relay-1ch',
    sku: 'OMB-MOD-RELAY1',
    name: '5V Single-Channel Relay Module',
    category: 'Sensors & Modules',
    price: 40,
    mrp: 40,
    inStock: true,
    shortDesc:
      'One-channel relay module for low-voltage automation and switching demonstrations.',
    fullDesc:
      'Indicative price. Check relay contact rating, isolation and trigger polarity on the supplied board. Mains wiring should be handled by a qualified person.',
    specs: [
      { label: 'Coil voltage', value: '5V' },
      { label: 'Channels', value: '1' },
      {
        label: 'Control',
        value: 'Logic input; board dependent',
      },
    ],
    boxContents: ['1x 5V 1-channel relay module'],
    image: IMAGES.relay1ch,
    createdOrder: 7,
  },

  {
    id: 'ombotics-soil-sensor',
    sku: 'OMB-SNS-SOIL',
    name: 'Soil Moisture Sensor Module',
    category: 'Sensors & Modules',
    price: 35,
    mrp: 35,
    inStock: true,
    shortDesc:
      'Soil moisture sensing module for smart irrigation and agriculture projects.',
    fullDesc:
      'YL-69-style resistive soil moisture sensor with comparator board. Corrosion can occur over time with resistive probes.',
    specs: [
      { label: 'Supply', value: '3.3–5V' },
      {
        label: 'Output',
        value: 'Analog / digital (board dependent)',
      },
      { label: 'Use', value: 'Soil moisture detection' },
    ],
    boxContents: [
      '1x soil probe',
      '1x comparator/interface board',
    ],
    image: IMAGES.soilsensor,
    createdOrder: 6,
  },

  {
    id: 'ombotics-pir-sensor',
    sku: 'OMB-SNS-PIR',
    name: 'PIR Motion Sensor HC-SR501',
    category: 'Sensors & Modules',
    price: 100,
    mrp: 100,
    inStock: true,
    shortDesc:
      'Passive infrared motion detection module for security and automation projects.',
    fullDesc:
      'HC-SR501-style PIR module with adjustable sensitivity and delay (module revision dependent).',
    specs: [
      { label: 'Supply', value: 'Typically 5V' },
      { label: 'Output', value: 'Digital HIGH / LOW' },
      { label: 'Use', value: 'Motion detection' },
    ],
    boxContents: ['1x PIR motion sensor module'],
    image: IMAGES.pirsensor,
    createdOrder: 5,
  },

  {
    id: 'ombotics-voltage-sensor',
    sku: 'OMB-MOD-VOLT',
    name: 'Voltage Sensor Module',
    category: 'Sensors & Modules',
    price: 40,
    mrp: 40,
    inStock: true,
    shortDesc:
      'Resistive voltage divider module for microcontroller voltage-monitoring experiments.',
    fullDesc:
      'Indicative price for a common voltage-divider sensor board. Verify its maximum input voltage and divider ratio before connecting it.',
    specs: [
      { label: 'Type', value: 'Resistive voltage divider' },
      { label: 'Output', value: 'Analog' },
      { label: 'Use', value: 'DC voltage monitoring' },
    ],
    boxContents: ['1x voltage sensor module'],
    image: IMAGES.voltagesensor,
    createdOrder: 4,
  },

  {
    id: 'ombotics-relay-2ch',
    sku: 'OMB-MOD-RELAY2',
    name: '5V Dual-Channel Relay Module',
    category: 'Sensors & Modules',
    price: 70,
    mrp: 70,
    inStock: true,
    shortDesc:
      'Two-channel relay module for switching two independent low-voltage loads.',
    fullDesc:
      'Indicative price. Confirm contact rating, trigger logic and isolation on the exact board. Mains wiring should be handled by a qualified person.',
    specs: [
      { label: 'Coil voltage', value: '5V' },
      { label: 'Channels', value: '2' },
      {
        label: 'Control',
        value: 'Logic inputs; board dependent',
      },
    ],
    boxContents: ['1x 5V 2-channel relay module'],
    image: IMAGES.relay1ch,
    createdOrder: 3,
  },

  {
    id: 'ombotics-oled-096',
    sku: 'OMB-DSP-OLED096',
    name: '0.96-inch OLED Display Module',
    category: 'Sensors & Modules',
    price: 200,
    mrp: 200,
    inStock: true,
    shortDesc:
      'Compact OLED display for sensor readings, robot status and embedded UI projects.',
    fullDesc:
      'Common 0.96-inch 128×64 OLED module, typically using SSD1306 controller and I²C interface. Confirm interface and address before coding.',
    specs: [
      { label: 'Size', value: '0.96 inch' },
      { label: 'Resolution', value: '128 × 64' },
      { label: 'Interface', value: 'Typically I²C' },
      {
        label: 'Logic',
        value: 'Module dependent, commonly 3.3–5V',
      },
    ],
    boxContents: ['1x 0.96-inch OLED module'],
    image: IMAGES.oled096,
    createdOrder: 2,
  },

  {
    id: 'ombotics-oled-13',
    sku: 'OMB-DSP-OLED13',
    name: '1.3-inch OLED Display Module',
    category: 'Sensors & Modules',
    price: 350,
    mrp: 350,
    inStock: true,
    shortDesc:
      'Larger OLED display for embedded dashboards and robotics status screens.',
    fullDesc:
      'Indicative price for a common 1.3-inch OLED module. Controller, resolution, interface and supply voltage vary by batch; confirm before ordering.',
    specs: [
      { label: 'Size', value: '1.3 inch' },
      {
        label: 'Display',
        value: 'OLED; resolution/model dependent',
      },
      {
        label: 'Interface',
        value: 'I²C or SPI, model dependent',
      },
    ],
    boxContents: [
      '1x 1.3-inch OLED module (model to be confirmed)',
    ],
    image: IMAGES.oled13,
    createdOrder: 1,
  },

  {
    id: 'ombotics-current-sensor',
    sku: 'OMB-SNS-CURRENT',
    name: 'Current Sensor Module (ACS712 Type)',
    category: 'Sensors & Modules',
    price: 120,
    mrp: 120,
    inStock: true,
    shortDesc:
      'Current measurement module for DC load monitoring and energy projects.',
    fullDesc:
      'Indicative price for an ACS712-style current sensor. Select the correct current range (5A, 20A or 30A variant) for the application.',
    specs: [
      {
        label: 'Sensor family',
        value: 'ACS712 type (variant dependent)',
      },
      { label: 'Output', value: 'Analog voltage' },
      { label: 'Use', value: 'Current and load monitoring' },
    ],
    boxContents: [
      '1x current sensor module; range to be confirmed',
    ],
    image: IMAGES.currentsensor,
    createdOrder: 0,
  },
];

// ==========================================
// WORKSHOP PROGRAMS
// ==========================================

export const WORKSHOP_PROGRAMS = [
  {
    id: 'school-college',
    index: '01',
    title: 'School & College Programs',
    format: 'Grades 6–12 & Undergrads',
    description:
      'Curriculum-aligned robotics for grades 6–12 and undergrads',
  },
  {
    id: 'corporate-training',
    index: '02',
    title: 'Corporate Training',
    format: 'Teams & Enterprises',
    description:
      'Automation and IoT workshops for teams and enterprises',
  },
  {
    id: 'weekend-bootcamps',
    index: '03',
    title: 'Weekend Bootcamps',
    format: '1–2 Day Intensive',
    description:
      'Intensive 1–2 day sessions open to all skill levels',
  },
];

// ==========================================
// LAB PACKAGES
// ==========================================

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
