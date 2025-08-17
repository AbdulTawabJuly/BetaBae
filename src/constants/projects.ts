import { 
  Zap, 
  Shield, 
  Cpu, 
  BarChart3, 
  MessageSquare, 
  Globe, 
  Calendar, 
  CloudLightning,
  Camera,
  Music,
  Video,
  FileText,
  ShoppingCart,
  CreditCard,
  Users,
  Mail,
  Phone,
  MapPin,
  Heart,
  Star,
  Settings,
  Database,
  Lock,
  Eye,
  TrendingUp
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

// Commented out temporary projects - now using real database data
/*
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
    name: 'PhotoStudio AI',
    description: 'AI-powered photo editing and enhancement platform with automated background removal, smart filters, and professional retouching tools. Perfect for photographers, e-commerce businesses, and social media creators.',
    icon: Camera,
    createdAt: new Date('2023-12-18'),
  },
  {
    id: '10',
    name: 'MusicMaker Pro',
    description: 'Cloud-based music production studio with virtual instruments, collaboration tools, and AI-assisted composition features. Enables musicians to create, record, and share music from anywhere in the world.',
    icon: Music,
    createdAt: new Date('2023-12-15'),
  },
  {
    id: '11',
    name: 'VideoEditor Cloud',
    description: 'Professional video editing platform with real-time collaboration, AI-powered effects, and cloud rendering capabilities. Streamlines video production workflows for content creators and marketing teams.',
    icon: Video,
    createdAt: new Date('2023-12-12'),
  },
  {
    id: '12',
    name: 'DocFlow',
    description: 'Intelligent document management system with OCR, automated workflows, and advanced search capabilities. Helps organizations digitize, organize, and streamline their document processes.',
    icon: FileText,
    createdAt: new Date('2023-12-10'),
  },
  {
    id: '13',
    name: 'EcomTracker',
    description: 'Comprehensive e-commerce analytics and optimization platform with conversion tracking, A/B testing, and customer behavior analysis. Helps online stores maximize their revenue and improve user experience.',
    icon: ShoppingCart,
    createdAt: new Date('2023-12-08'),
  },
  {
    id: '14',
    name: 'PayFlow',
    description: 'Secure payment processing platform with multi-currency support, fraud detection, and automated reconciliation. Simplifies payment management for businesses of all sizes.',
    icon: CreditCard,
    createdAt: new Date('2023-12-05'),
  },
  {
    id: '15',
    name: 'TeamSync',
    description: 'Collaborative workspace platform with real-time editing, project management, and team communication tools. Enhances productivity and fosters better collaboration in remote and hybrid teams.',
    icon: Users,
    createdAt: new Date('2023-12-03'),
  },
  {
    id: '16',
    name: 'EmailCampaign Pro',
    description: 'Advanced email marketing automation platform with smart segmentation, behavioral triggers, and comprehensive analytics. Helps businesses build stronger relationships with their audience.',
    icon: Mail,
    createdAt: new Date('2023-11-30'),
  },
  {
    id: '17',
    name: 'CallCenter AI',
    description: 'AI-powered call center management system with intelligent routing, sentiment analysis, and performance optimization. Improves customer service quality and agent productivity.',
    icon: Phone,
    createdAt: new Date('2023-11-28'),
  },
  {
    id: '18',
    name: 'LocationTracker',
    description: 'GPS-based fleet management and location tracking platform with real-time monitoring, route optimization, and geofencing capabilities. Perfect for logistics and delivery businesses.',
    icon: MapPin,
    createdAt: new Date('2023-11-25'),
  },
  {
    id: '19',
    name: 'HealthMonitor',
    description: 'Comprehensive health and wellness tracking platform with wearable integration, personalized insights, and healthcare provider connectivity. Empowers users to take control of their health.',
    icon: Heart,
    createdAt: new Date('2023-11-22'),
  },
  {
    id: '20',
    name: 'ReviewManager',
    description: 'Online reputation management platform with review monitoring, sentiment analysis, and automated response tools. Helps businesses maintain positive online presence and customer satisfaction.',
    icon: Star,
    createdAt: new Date('2023-11-20'),
  },
  {
    id: '21',
    name: 'ConfigMaster',
    description: 'Centralized configuration management system with version control, environment management, and deployment automation. Streamlines DevOps processes and reduces configuration errors.',
    icon: Settings,
    createdAt: new Date('2023-11-18'),
  },
  {
    id: '22',
    name: 'DataVault',
    description: 'Enterprise data warehouse and analytics platform with real-time processing, data governance, and advanced visualization tools. Enables organizations to unlock the full potential of their data.',
    icon: Database,
    createdAt: new Date('2023-11-15'),
  },
  {
    id: '23',
    name: 'AccessControl',
    description: 'Comprehensive identity and access management solution with multi-factor authentication, role-based permissions, and audit logging. Ensures secure access to critical business resources.',
    icon: Lock,
    createdAt: new Date('2023-11-12'),
  },
  {
    id: '24',
    name: 'MonitorPro',
    description: 'Real-time application performance monitoring and alerting platform with distributed tracing, error tracking, and capacity planning tools. Helps teams maintain optimal system performance.',
    icon: Eye,
    createdAt: new Date('2023-11-10'),
  },
  {
    id: '25',
    name: 'GrowthAnalytics',
    description: 'Comprehensive growth marketing platform with funnel analysis, conversion optimization, and customer lifetime value tracking. Helps businesses scale efficiently and maximize ROI.',
    icon: TrendingUp,
    createdAt: new Date('2023-11-08'),
  },
];
*/

// Commented out trashed projects - now using real database data
/*
export const TRASHED_PROJECTS: ProjectData[] = [
  {
    id: '26',
    name: 'Email Blast Pro',
    description: 'Comprehensive email marketing automation platform with drag-and-drop campaign builder, advanced segmentation, and detailed performance analytics. Helps businesses create engaging email campaigns that drive conversions.',
    icon: Zap,
    createdAt: new Date('2023-12-15'),
    isDeleted: true,
    deletedAt: new Date('2024-01-20'),
  },
  {
    id: '27',
    name: 'Invoice Tracker',
    description: 'Automated invoicing and payment tracking system with recurring billing, payment reminders, and financial reporting. Simplifies billing processes for freelancers and small businesses.',
    icon: BarChart3,
    createdAt: new Date('2023-12-10'),
    isDeleted: true,
    deletedAt: new Date('2024-01-18'),
  },
];
*/
