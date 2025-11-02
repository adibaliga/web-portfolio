import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '2',
    title: 'Enterprise CRM Application',
    description: 'Full-featured CRM system with customer management, sales pipeline, and analytics dashboard.',
    longDescription: 'A comprehensive enterprise CRM solution designed to streamline customer relationship management. Features include advanced customer segmentation, sales pipeline visualization, automated workflows, and detailed analytics. The application handles complex data relationships while maintaining optimal performance at scale.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    technologies: ['React', 'Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'GraphQL', 'Material UI'],
    category: 'full-stack',
    features: [
      'Customer relationship management',
      'Sales pipeline tracking',
      'Advanced analytics dashboard',
      'Automated workflow engine',
      'Role-based access control',
    ],
    achievements: [
      'Directed full-stack development team',
      'Improved data processing speed by 35%',
      'Implemented scalable microservices architecture',
    ],
  },
  {
    id: '1',
    title: 'IoT Light Control System',
    description: 'Real-time IoT platform for controlling smart lights across mobile and web interfaces with live status monitoring.',
    longDescription: 'A comprehensive IoT solution enabling real-time control of smart lighting systems through both mobile and web applications. The system features live status monitoring, scheduling capabilities, and energy consumption tracking. Built with React Native for mobile and Next.js for web, connected via WebSocket for real-time updates.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    technologies: ['React.js', 'Socket.IO', 'Node.js', 'WebSocket'],
    category: 'iot',
    features: [
      'Real-time light control and monitoring',
      'Cross-platform mobile and web support',
      'Live status updates via WebSocket',
      'Scheduling and automation',
      'Energy consumption analytics',
    ],
    achievements: [
      'Led development of entire IoT ecosystem',
      'Achieved 99.9% uptime for real-time connections',
      'Optimized WebSocket connections for 30% better performance',
    ],
  },
  {
    id: '3',
    title: 'Healthcare Management Platform',
    description: 'Modern healthcare platform with patient records, appointment scheduling, and telemedicine capabilities.',
    longDescription: 'A secure healthcare management platform facilitating patient care coordination. The system includes electronic health records (EHR), appointment scheduling, telemedicine video consultations, and secure messaging. The platform ensures patient data security and privacy with robust authentication and encryption.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'PrimeReact components', 'Node.js', 'Express.js', 'Jest', 'Cypress', 'Storybook'],
    category: 'web',
    features: [
      'Electronic health records (EHR)',
      'Appointment scheduling system',
      'Telemedicine video consultations',
      'Secure patient messaging',
      'Data security and encryption',
    ],
    achievements: [
      'Delivered secure and scalable healthcare solution',
      'Reduced appointment booking time by 40%',
      'Achieved 99.5% uptime during peak hours',
    ],
  },
];
