import type { LucideIcon } from 'lucide-react'
import { Code2, Database, Github, Layers3, Linkedin, Mail, MapPin, Phone, ServerCog, ShieldCheck } from 'lucide-react'

export type ContactLink = {
  label: string
  value: string
  href: string
  icon: LucideIcon
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const contacts: ContactLink[] = [
  { label: 'Email', value: 'Jawad.ru1@gmail.com', href: 'mailto:Jawad.ru1@gmail.com', icon: Mail },
  { label: 'Phone', value: '+963 987372763', href: 'tel:+963987372763', icon: Phone },
  { label: 'Location', value: 'Damascus, Syria', href: '#contact', icon: MapPin },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/JawadRustom', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/jawad-rustom', icon: Linkedin },
]

export const footerLinks = [
  ...contacts.map((contact) => ({ ...contact, text: contact.value })),
  ...socialLinks.map((social) => ({ ...social, text: social.label })),
]

export const services = [
  {
    title: 'Laravel Backend Systems',
    description:
      'Production-ready PHP and Laravel applications with clean architecture and maintainable backend logic.',
    icon: ServerCog,
  },
  {
    title: 'RESTful API Development',
    description:
      'Structured APIs for web and mobile clients using API Resources, Form Requests, validation, and MySQL.',
    icon: Code2,
  },
  {
    title: 'Admin Panels & Dashboards',
    description: 'Custom Blade, Tailwind CSS, and Filament panels for internal workflows and business operations.',
    icon: Layers3,
  },
  {
    title: 'Authentication & Permissions',
    description: 'Sanctum, Passport, OAuth 2.0, RBAC, Spatie Permission, and secure authorization flows.',
    icon: ShieldCheck,
  },
]

export const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Delivered' },
  { value: '5', label: 'Core Backend Domains' },
  { value: '2', label: 'Languages' },
]

export const skillBars = [
  { label: 'PHP / Laravel', value: 95 },
  { label: 'RESTful APIs', value: 92 },
  { label: 'MySQL & Database Design', value: 88 },
  { label: 'Authentication / RBAC', value: 86 },
  { label: 'Filament / Admin Panels', value: 84 },
  { label: 'Jobs, Queues & Notifications', value: 80 },
]

export const skillCloud = [
  'PHP',
  'Laravel',
  'RESTful APIs',
  'MVC',
  'Eloquent ORM',
  'API Resources',
  'Form Requests',
  'Service/Repository Pattern',
  'Laravel Sanctum',
  'Laravel Passport',
  'OAuth 2.0',
  'Spatie Permission',
  'RBAC',
  'MySQL',
  'Migrations',
  'Query Optimization',
  'Jobs & Queues',
  'Notifications',
  'Mail',
  'File Uploads',
  'Localization',
  'Filament',
  'Livewire',
  'Blade',
  'JavaScript',
  'jQuery',
  'Tailwind CSS',
  'Git',
  'GitHub',
  'GitLab',
  'Bitbucket',
  'Postman',
  'Composer',
  'FCM',
  'Google APIs',
  'Laravel Reverb',
]

export const techStackIcons = [
  { name: 'PHP', slug: 'php', tone: '777bb4' },
  { name: 'Laravel', slug: 'laravel', tone: 'ff2d20' },
  { name: 'MySQL', slug: 'mysql', tone: '4479a1' },
  { name: 'Filament', slug: 'filament', tone: 'fdae4b' },
  { name: 'Livewire', slug: 'livewire', tone: '4e56a6' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', tone: '06b6d4' },
  { name: 'JavaScript', slug: 'javascript', tone: 'f7df1e' },
  { name: 'jQuery', slug: 'jquery', tone: '0769ad' },
  { name: 'Git', slug: 'git', tone: 'f05032' },
  { name: 'GitHub', slug: 'github', tone: '181717' },
  { name: 'GitLab', slug: 'gitlab', tone: 'fc6d26' },
  { name: 'Postman', slug: 'postman', tone: 'ff6c37' },
  { name: 'Composer', slug: 'composer', tone: '885630' },
  { name: 'Firebase', slug: 'firebase', tone: 'ffca28' },
  { name: 'Google APIs', slug: 'google', tone: '4285f4' },
]

export const experiences = [
  {
    role: 'Backend Developer',
    company: 'E-Solutions Group',
    period: '2023 - 2024',
    bullets: [
      'Developed and maintained Laravel-based web applications for production use.',
      'Built RESTful APIs for web and mobile clients.',
      'Implemented authentication and authorization features.',
      'Worked with MySQL databases and optimized backend performance.',
      'Collaborated with frontend and mobile developers to deliver production projects.',
    ],
  },
  {
    role: 'IT Help Desk',
    company: 'CurePharma',
    period: '2024 - 2025',
    bullets: [
      'Provided technical support and troubleshooting for internal users.',
      'Maintained systems and helped ensure smooth daily IT operations.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Expentech',
    period: '2025 - 2026',
    bullets: [
      'Developed backend APIs using Laravel for a large-scale web application.',
      'Built and maintained a custom admin panel for internal workflows.',
      'Implemented authentication, validation, and database relationships.',
      'Worked with MySQL, API Resources, and Form Requests to deliver clean backend logic.',
    ],
  },
  {
    role: 'Freelance Backend Developer',
    company: 'Freelance',
    period: '2023 - Present',
    bullets: [
      'Developed Laravel-based backend systems for multiple web and mobile applications.',
      'Built RESTful APIs, Filament dashboards, authentication systems, and database-driven features.',
      'Worked on projects including Fahemni, Pharma Assist, DTC App, Baladi, and X-calcu.',
    ],
  },

]

export const projects = [
  {
    name: 'Pets Heaven',
    category: 'Laravel / Reverb / APIs',
    bullets: [
      'Developed a custom administration panel using Blade and Tailwind CSS.',
      'Implemented real-time chat using Laravel Reverb and WebSockets.',
      'Built RESTful APIs for mobile and web clients.',
    ],
  },
  {
    name: 'Baladi',
    category: 'Laravel / Filament / MySQL',
    bullets: [
      'Developed Laravel RESTful APIs for managing platform services and user interactions.',
      'Built backend modules for users, requests, categories, and administrative workflows.',
      'Created a Filament admin panel and implemented validation, authentication, and database relationships.',
    ],
  },
  {
    name: 'AGF Tutoring Platform',
    category: 'APIs / Google Auth / Filament',
    bullets: [
      'Developed RESTful APIs for student and tutor management.',
      'Implemented Google Authentication and built a Filament admin dashboard.',
      'Optimized database queries and application performance.',
    ],
  },
  {
    name: 'Fahemni',
    category: 'Education / Laravel / Blade',
    bullets: [
      'Developed an educational Laravel platform using Blade and RESTful APIs.',
      'Structured backend logic using the Service/Repository Pattern for maintainable code.',
      'Built backend features to manage educational content and support web client communication.',
    ],
  },
]

export const otherProjects = [
  'X-calcu',
  'TreeFoundation',
  'Dr.Calories',
  'Qater Alwadaq',
  'Pharma Assist',
  'DTC App',
  'HIMS',
]

export const education = [
  {
    degree: 'Diploma in Computer Information Systems (CIS)',
    school: 'Damascus Training Center (DTC)',
    period: '2020 - 2023',
    note: 'Grade: Excellent - 10/10',
  },
  {
    degree: "Bachelor's Degree in Information Technology (BAIT)",
    school: 'Syrian Virtual University (SVU)',
    period: '2023 - Present',
    note: 'Currently studying',
  },
]

export const aboutHighlights = ['Arabic (Native)', 'English (Intermediate)', 'Damascus, Syria', 'Freelance Available']

export const backendFocus = {
  icon: Database,
  title: 'Backend & Database Engineering',
  description:
    'Building reliable Laravel backends with MySQL, REST APIs, Eloquent ORM, migrations, relational data modeling, authentication, and optimized queries.',
}
