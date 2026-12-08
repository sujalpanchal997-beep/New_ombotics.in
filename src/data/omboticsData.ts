export const WHATSAPP_NUMBER = '917224996889';
export const PHONE_DISPLAY = '+91 72249 96889';
export const CONTACT_EMAIL = 'sujalpanchal997@gmail.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface HeroMetric {
  value: string;
  label: string;
}

export const HERO_METRICS: HeroMetric[] = [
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

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: ServiceIconKey;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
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

export type ProductCategory =
  | 'All'
  | 'Robotics Kits'
  | 'Components'
  | '3D Printing'
  | 'Ready-Made Projects';

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  specs: string;
  description: string;
  availability: string;
  image?: string;
  schematicType?: 'automation-controller' | 'humanoid-servo';
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Robotics Kits',
  'Components',
  '3D Printing',
  'Ready-Made Projects',
];

export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: 'kit-autonomous-rover',
    sku: 'OMB-KIT-01',
    name: '4WD Autonomous Rover Kit',
    category: 'Robotics Kits',
    price: 2499,
    specs: 'ATmega2560 · Ultrasonic Array · Dual H-Bridge',
    description:
      'Complete aluminum-chassis obstacle-avoidance rover kit with pre-mapped wiring harness and step-by-step build guide.',
    availability: 'In Stock',
    image: '/src/assets/images/product_robotics_kit_1796540680513.jpg',
  },
  {
    id: 'mcu-component-bundle',
    sku: 'OMB-CMP-02',
    name: 'Pro Maker MCU & Sensor Pack',
    category: 'Components',
    price: 1799,
    specs: 'ESP32 + Uno R3 · MG996R Servos · LiDAR ToF',
    description:
      'Curated electronics kit featuring Wi-Fi microcontroller boards, high-torque metal-gear servos, and motor drivers.',
    availability: 'In Stock',
    image: '/src/assets/images/product_components_mcu_1796540681222.jpg',
  },
  {
    id: '3d-carbon-gripper',
    sku: 'OMB-3DP-03',
    name: 'Custom Carbon-PLA & Resin Print Service',
    category: '3D Printing',
    price: 899,
    specs: '0.12mm Layer · Carbon-CF / Tough Grey Resin',
    description:
      'Precision mechanical housings, planetary gearboxes, and custom robotic end-effectors printed to CAD tolerances.',
    availability: '2–4 Days Dispatch',
    image: '/src/assets/images/product_3d_printing_1796540680287.jpg',
  },
  {
    id: 'ready-6dof-arm',
    sku: 'OMB-PRJ-04',
    name: 'Desktop 6-DOF Articulated Arm',
    category: 'Ready-Made Projects',
    price: 8499,
    specs: '6-Axis Kinematics · Parallel Gripper · Calibrated',
    description:
      'Pre-assembled and factory-tested desktop robotic manipulator ready for lab demonstrations and pick-and-place tasks.',
    availability: 'Demo-Ready',
    image: '/src/assets/images/hero_robotic_arm_1796540679049.jpg',
  },
  {
    id: 'kit-workshop-starter',
    sku: 'OMB-KIT-05',
    name: 'School & College STEM Robotics Lab Pack',
    category: 'Robotics Kits',
    price: 4999,
    specs: '5-Student Team Set · Breadboards · Multimeter Included',
    description:
      'Classroom-ready hardware kit aligned with our curriculum workshops for hands-on embedded systems and robotics.',
    availability: 'In Stock',
    image: '/src/assets/images/workshop_robotics_lab_1796540680032.jpg',
  },
  {
    id: 'cmp-iot-relay-node',
    sku: 'OMB-CMP-06',
    name: 'Industrial IoT Automation Node',
    category: 'Components',
    price: 3299,
    specs: '8-Channel Opto-Relay · RS485 Modbus · Wi-Fi/BLE',
    description:
      'DIN-rail ready industrial automation controller engineered for smart factory telemetry and home automation deployment.',
    availability: 'In Stock',
    schematicType: 'automation-controller',
  },
];

export interface WorkshopTrack {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const WORKSHOP_TRACKS: WorkshopTrack[] = [
  {
    id: 'schools',
    index: '01',
    title: 'School & College Programs',
    description: 'Curriculum-aligned robotics for grades 6–12 and undergrads',
  },
  {
    id: 'corporate',
    index: '02',
    title: 'Corporate Training',
    description: 'Automation and IoT workshops for teams and enterprises',
  },
  {
    id: 'bootcamps',
    index: '03',
    title: 'Weekend Bootcamps',
    description: 'Intensive 1–2 day sessions open to all skill levels',
  },
];

export interface CompanySpec {
  label: string;
  value: string;
}

export const COMPANY_SPECS: CompanySpec[] = [
  { label: 'Founded', value: '2024' },
  { label: 'Domain', value: 'Robotics & Automation' },
  { label: 'Reach', value: 'Pan-India' },
  { label: 'Mode', value: 'B2C + B2B' },
];

export interface TeamMember {
  initials: string;
  role: string;
  name: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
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

export const HERO_IMAGE_PATH = '/src/assets/images/hero_robotic_arm_1796540679049.jpg';
export const WORKSHOP_IMAGE_PATH = '/src/assets/images/workshop_robotics_lab_1796540680032.jpg';
