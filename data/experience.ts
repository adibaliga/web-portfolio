import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Indea Design Systems',
    role: 'Senior Software Developer',
    location: 'Mangaluru, India',
    startDate: '2022-03-01',
    endDate: null,
    description: [
      'Led development of IoT project with real-time light control system for both mobile and web platforms, managing cross-functional teams and ensuring seamless integration between frontend and backend systems.',
      'Directed CRM software development, implementing scalable architecture patterns and optimizing performance for enterprise-level customer relationship management.',
      'Optimized UI components for enhanced responsiveness and accessibility, achieving WCAG AA compliance across all user interfaces.',
      'Collaborated with backend teams on API integration, designing RESTful APIs and GraphQL endpoints for efficient data exchange.',
      'Mentored junior developers and conducted code reviews to maintain high code quality standards and best practices.',
    ],
    technologies: ['React', 'Next.js', 'React Native', 'TypeScript', 'Node.js', 'Socket.IO', 'GraphQL', 'PostgreSQL'],
  },
  {
    id: '2',
    company: 'Rockstar Software',
    role: 'Software Engineer',
    location: 'Mangaluru, India',
    startDate: '2021-11-01',
    endDate: '2022-03-01',
    description: [
      'Delivered technical solutions meeting performance benchmarks, consistently exceeding project requirements and deadlines.',
      'Collaborated closely with UI/UX designers to implement pixel-perfect designs while maintaining code quality and performance.',
      'Developed modular code architecture using component-based patterns, improving code reusability by 40% and reducing development time.',
      'Participated in Agile methodologies including daily standups, sprint planning, and retrospectives to ensure efficient project delivery.',
      'Implemented automated testing strategies, increasing test coverage to 85% and reducing production bugs by 30%.',
    ],
    technologies: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Git', 'Jest'],
  },
  {
    id: '3',
    company: 'Epitas Software LLP',
    role: 'Software Engineer',
    location: 'Mangaluru, India',
    startDate: '2019-10-01',
    endDate: '2021-10-01',
    description: [
      'Optimized applications for cross-platform compatibility, ensuring consistent functionality across different browsers and devices.',
      'Conducted performance profiling and optimization, resulting in 30-35% improvements in application load times and responsiveness.',
      'Collaborated with hardware and software teams to integrate solutions, ensuring seamless communication between system components.',
      'Developed responsive web applications using modern frontend frameworks, improving user experience across desktop and mobile devices.',
      'Maintained and refactored legacy codebases, improving code maintainability and reducing technical debt.',
    ],
    technologies: ['JavaScript', 'React', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Git', 'Webpack'],
  },
];

