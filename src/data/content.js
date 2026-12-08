import {
  CodeXml,
  Cloud,
  Brain,
  ShieldCheck,
  Smartphone,
  ChartColumn,
  Rocket,
  Users,
  Target,
  Zap,
} from 'lucide-react';

export const company = {
  name: 'NovaTech',
  suffix: 'Solutions',
  email: 'hello@novatech.example',
  phone: '+1 (555) 014-2290',
  address: '420 Innovation Way, Suite 300, Austin, TX',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const heroStats = [
  { value: '250+', label: 'Projects delivered' },
  { value: '98%', label: 'Client retention' },
  { value: '40+', label: 'Engineers & designers' },
];

export const trustedBy = ['Lumina', 'Vertex', 'Orbitly', 'Quantia', 'Helix', 'Northwind'];

export const aboutValues = [
  {
    icon: Target,
    title: 'Outcome-driven',
    text: 'Every sprint is tied to a business metric, not just a feature list.',
  },
  {
    icon: Users,
    title: 'One embedded team',
    text: 'Strategy, design and engineering work side by side with your people.',
  },
  {
    icon: Zap,
    title: 'Fast, then faster',
    text: 'Weekly releases and automated pipelines keep momentum high.',
  },
  {
    icon: Rocket,
    title: 'Built to scale',
    text: 'Architecture that is ready for your next million users from day one.',
  },
];

export const aboutHighlights = [
  'Founded in 2014 by engineers from leading SaaS companies',
  'ISO 27001 aligned security and delivery practices',
  'Partners with startups and Fortune 500 teams alike',
];

export const services = [
  {
    icon: CodeXml,
    title: 'Custom Software Development',
    text: 'Robust web platforms and internal tools engineered around your workflows and built to last.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    text: 'Migrations, infrastructure as code and CI/CD pipelines on AWS, Azure and Google Cloud.',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    text: 'From predictive models to LLM-powered assistants, we turn your data into intelligent features.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    text: 'Native and cross-platform apps for iOS and Android with polished, high-performance UX.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    text: 'Security audits, penetration testing and compliance programs that protect what matters.',
  },
  {
    icon: ChartColumn,
    title: 'Data & Analytics',
    text: 'Modern data stacks, pipelines and dashboards that give every team a single source of truth.',
  },
];

export const projects = [
  {
    title: 'FinFlow Banking Platform',
    category: 'FinTech · Web & Mobile',
    text: 'A digital banking suite serving 1.2M customers, with real-time payments and fraud detection.',
    metrics: [
      { value: '3.4x', label: 'faster onboarding' },
      { value: '-42%', label: 'support tickets' },
    ],
    tags: ['React', 'Node.js', 'AWS'],
    theme: 'blue',
  },
  {
    title: 'MediCore Health Analytics',
    category: 'Healthcare · Data & AI',
    text: 'A HIPAA-compliant analytics platform predicting patient readmissions for hospital networks.',
    metrics: [
      { value: '87%', label: 'prediction accuracy' },
      { value: '$2.1M', label: 'annual savings' },
    ],
    tags: ['Python', 'TensorFlow', 'Azure'],
    theme: 'navy',
  },
  {
    title: 'ShipSmart Logistics Hub',
    category: 'Logistics · Cloud',
    text: 'A cloud-native fleet and route optimization system coordinating 8,000 daily deliveries.',
    metrics: [
      { value: '-18%', label: 'fuel costs' },
      { value: '99.99%', label: 'uptime' },
    ],
    tags: ['Go', 'Kubernetes', 'GCP'],
    theme: 'sky',
  },
];

export const footerColumns = [
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '#about' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Software Development', href: '#services' },
      { label: 'Cloud & DevOps', href: '#services' },
      { label: 'AI & Machine Learning', href: '#services' },
      { label: 'Cybersecurity', href: '#services' },
    ],
  },
];
