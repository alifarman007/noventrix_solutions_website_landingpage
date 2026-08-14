// Single source of truth for all page copy.
// Editing text/cards here updates the site — no component changes needed.

export const navLinks = [
  { label: 'AI Solutions', href: '#ai' },
  { label: 'Enterprise Systems', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'AI Workforce', href: '#workforce' },
  { label: 'Technology', href: '#technology' },
  { label: 'Insights', href: '#insights' },
  { label: 'Company', href: '#company' },
]

export const coreNodes = ['AI Agents', 'ERP', 'CRM', 'Data', 'Cloud', 'Cybersecurity']

export const coreStatus = [
  { label: 'Connected Systems', value: '12' },
  { label: 'AI Agents', value: '1,000+' },
  { label: 'Intelligence', value: 'ONLINE' },
]

export const architectureItems = [
  { id: 'a', label: 'Intelligence' },
  { id: 'b', label: 'Enterprise Systems' },
  { id: 'c', label: 'Digital Infrastructure' },
  { id: 'd', label: 'Trust & Security' },
]

export const architecturePillars = [
  {
    number: '01 — INTELLIGENCE',
    title: 'AI That Understands',
    text: 'AI agents, computer vision, OCR, predictive intelligence, and decision systems.',
  },
  {
    number: '02 — INTEGRATION',
    title: 'Systems That Connect',
    text: 'ERP, CRM, data, cloud, IoT, and enterprise applications working together.',
  },
  {
    number: '03 — OUTCOME',
    title: 'Businesses That Evolve',
    text: 'Better decisions, automated operations, stronger customer experience, and scalable growth.',
  },
]

export const intelligenceMap = [
  { number: '01', title: 'Customer', text: 'Every interaction becomes an intelligent signal.' },
  { number: '02', title: 'AI Support', text: 'Automated engagement and intelligent response.' },
  { number: '03', title: 'CRM', text: 'Connected customer and business intelligence.' },
  { number: '04', title: 'ERP', text: 'Unified operational and financial intelligence.' },
  { number: '05', title: 'AI Decisions', text: 'From enterprise data to intelligent action.' },
]

export const workforce = [
  {
    icon: 'BA',
    title: 'AI Business Analyst',
    text: 'Analyze requirements and convert business complexity into actionable intelligence.',
    tags: ['Analysis', 'Strategy'],
  },
  {
    icon: 'DEV',
    title: 'AI Developer',
    text: 'Accelerate software engineering and enterprise application development.',
    tags: ['Engineering', 'Code'],
  },
  {
    icon: 'QA',
    title: 'AI QA Engineer',
    text: 'Automate quality assurance, testing, and validation across enterprise systems.',
    tags: ['Testing', 'Quality'],
  },
  {
    icon: 'AI',
    title: 'AI Support Agent',
    text: 'Deliver intelligent customer engagement and automated support experiences.',
    tags: ['Support', 'Automation'],
  },
]

export const solutions = [
  {
    icon: 'ERP',
    title: 'NexusIQ ERP',
    text: 'AI-native enterprise resource planning for intelligent business operations.',
  },
  { icon: 'HMS', title: 'MediClinic HMS', text: 'AI and IoT-enabled healthcare management ecosystem.' },
  { icon: 'AI', title: 'AI Customer Support', text: 'Intelligent automated customer engagement and support.' },
  { icon: 'CV', title: 'Vision AI', text: 'Computer vision solutions for intelligent monitoring and automation.' },
  { icon: 'OCR', title: 'OCR AI', text: 'Intelligent document understanding and data extraction.' },
  { icon: 'AUTO', title: 'AI Automation', text: 'Intelligent workflow automation and process optimization.' },
  { icon: 'SEC', title: 'Cybersecurity', text: 'Enterprise security and vulnerability assessment.' },
  { icon: 'AI', title: 'AI Workforce', text: 'Specialized digital intelligence for enterprise productivity.' },
]

export const industries = [
  {
    id: 'retail',
    label: 'Retail',
    challenge: 'Fragmented Customer Experience',
    solution: 'AI Support + CRM + Analytics',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    challenge: 'Manual and Disconnected Operations',
    solution: 'AI + ERP + IoT',
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    challenge: 'Disconnected Healthcare Operations',
    solution: 'AI + HMS + IoT',
  },
  {
    id: 'government',
    label: 'Government',
    challenge: 'Complex Administrative Processes',
    solution: 'AI Automation + Data Intelligence',
  },
  {
    id: 'finance',
    label: 'Financial Services',
    challenge: 'Data Complexity and Risk',
    solution: 'AI Analytics + Cybersecurity',
  },
]

export const journey = [
  { step: '01', title: 'DISCOVER', text: 'AI Assessment' },
  { step: '02', title: 'ARCHITECT', text: 'AI Strategy' },
  { step: '03', title: 'BUILD', text: 'Enterprise Systems' },
  { step: '04', title: 'INTEGRATE', text: 'ERP + CRM + Data' },
  { step: '05', title: 'AUTOMATE', text: 'AI Agents' },
  { step: '06', title: 'SECURE', text: 'Cybersecurity' },
  { step: '07', title: 'SCALE', text: 'Continuous Innovation' },
]

export const techStack = [
  { title: 'AI & Intelligence', items: ['AI Agents', 'Computer Vision', 'OCR', 'ML'] },
  { title: 'Application Engineering', items: ['React', 'Python', 'APIs', 'Microservices'] },
  { title: 'Data & Infrastructure', items: ['PostgreSQL', 'Cloud', 'DevOps', 'Analytics'] },
  { title: 'Security & Governance', items: ['Cybersecurity', 'VAPT', 'Identity', 'Governance'] },
]

export const footerColumns = [
  {
    title: 'AI SOLUTIONS',
    links: ['AI Workforce', 'AI Customer Support', 'Vision AI', 'OCR AI'],
  },
  {
    title: 'ENTERPRISE SYSTEMS',
    links: ['NexusIQ ERP', 'MediClinic HMS', 'CRM', 'Custom Systems'],
  },
  {
    title: 'COMPANY',
    links: ['About', 'Insights', 'Careers', 'Contact'],
  },
]
