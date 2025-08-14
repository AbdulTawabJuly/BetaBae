import { 
  Zap, 
  Shield, 
  Cpu, 
  BarChart3, 
  MessageSquare, 
  Globe, 
  Calendar, 
  CloudLightning 
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface ProjectData {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  createdAt: Date;
  isDeleted?: boolean;
  deletedAt?: Date;
}

export const TEMPORARY_PROJECTS: ProjectData[] = [
  {
    id: '1',
    name: 'TaskFlow Pro',
    description: 'A comprehensive project management platform that streamlines team collaboration with advanced workflow automation, real-time notifications, and intelligent task prioritization. Perfect for scaling teams who need to maintain productivity while growing their business operations.',
    icon: BarChart3,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'SecureVault',
    description: 'Enterprise-grade password management solution with zero-knowledge encryption, team sharing capabilities, and advanced security auditing. Helps organizations protect sensitive data while maintaining seamless user experience across all platforms and devices.',
    icon: Shield,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    name: 'CloudSync Engine',
    description: 'Intelligent cloud storage optimization platform that automatically manages file synchronization, reduces storage costs, and provides real-time backup solutions. Integrates with major cloud providers to deliver seamless data management experience.',
    icon: CloudLightning,
    createdAt: new Date('2024-01-08'),
  },
  {
    id: '4',
    name: 'ChatBot Builder',
    description: 'No-code conversational AI platform that enables businesses to create sophisticated chatbots with natural language processing, multi-channel deployment, and comprehensive analytics dashboard. Transform customer support with intelligent automation.',
    icon: MessageSquare,
    createdAt: new Date('2024-01-05'),
  },
  {
    id: '5',
    name: 'Analytics Hub',
    description: 'Advanced business intelligence platform that transforms raw data into actionable insights through interactive dashboards, predictive analytics, and automated reporting. Empowers data-driven decision making across all business functions.',
    icon: BarChart3,
    createdAt: new Date('2024-01-03'),
  },
  {
    id: '6',
    name: 'API Gateway Pro',
    description: 'Scalable API management solution with rate limiting, authentication, monitoring, and documentation tools. Streamlines microservices architecture while providing robust security and performance optimization for modern applications.',
    icon: Cpu,
    createdAt: new Date('2023-12-28'),
  },
  {
    id: '7',
    name: 'ScheduleMaster',
    description: 'Smart appointment booking system with calendar integration, automated reminders, and customer management features. Perfect for service-based businesses looking to optimize their scheduling workflow and reduce no-shows.',
    icon: Calendar,
    createdAt: new Date('2023-12-25'),
  },
  {
    id: '8',
    name: 'WebCrawler Plus',
    description: 'Professional web scraping and data extraction platform with visual selector tools, scheduled crawling, and data export capabilities. Enables businesses to gather competitive intelligence and market research efficiently.',
    icon: Globe,
    createdAt: new Date('2023-12-20'),
  },
  {
    id: '9',
    name: 'API Gateway Pro',
    description: 'Scalable API management solution with rate limiting, authentication, monitoring, and documentation tools. Streamlines microservices architecture while providing robust security and performance optimization for modern applications.',
    icon: Cpu,
    createdAt: new Date('2023-12-28'),
  },
  {
    id: '10',
    name: 'ScheduleMaster',
    description: 'Smart appointment booking system with calendar integration, automated reminders, and customer management features. Perfect for service-based businesses looking to optimize their scheduling workflow and reduce no-shows.',
    icon: Calendar,
    createdAt: new Date('2023-12-25'),
  },
  {
    id: '11',
    name: 'WebCrawler Plus',
    description: 'Professional web scraping and data extraction platform with visual selector tools, scheduled crawling, and data export capabilities. Enables businesses to gather competitive intelligence and market research efficiently.',
    icon: Globe,
    createdAt: new Date('2023-12-20'),
  },
];

export const TRASHED_PROJECTS: ProjectData[] = [
  {
    id: '9',
    name: 'Email Blast Pro',
    description: 'Comprehensive email marketing automation platform with drag-and-drop campaign builder, advanced segmentation, and detailed performance analytics. Helps businesses create engaging email campaigns that drive conversions.',
    icon: Zap,
    createdAt: new Date('2023-12-15'),
    isDeleted: true,
    deletedAt: new Date('2024-01-20'),
  },
  {
    id: '10',
    name: 'Invoice Tracker',
    description: 'Automated invoicing and payment tracking system with recurring billing, payment reminders, and financial reporting. Simplifies billing processes for freelancers and small businesses.',
    icon: BarChart3,
    createdAt: new Date('2023-12-10'),
    isDeleted: true,
    deletedAt: new Date('2024-01-18'),
  },
];
