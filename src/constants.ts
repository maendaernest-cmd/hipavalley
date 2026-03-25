import { Project, Service, TeamMember, Job, BlogPost, FAQ } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Borrowdale Luxury Residence',
    slug: 'borrowdale-luxury-residence',
    category: 'Residential',
    location: 'Borrowdale, Harare',
    completionDate: '2025-03-15',
    client: 'Private Homeowner',
    size: '620 sqm',
    description: 'A contemporary 5-bedroom family home featuring sustainable design and luxury finishes.',
    challenge: 'Steep site requiring extensive earthworks and specialized retaining structures.',
    solution: 'Implemented a terraced design that follows the natural contours of the land, maximizing views while ensuring structural integrity.',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800'
    ],
    featured: true
  },
  {
    id: '2',
    title: 'Chisipite Modern Villa',
    slug: 'chisipite-modern-villa',
    category: 'Residential',
    location: 'Chisipite, Harare',
    completionDate: '2025-01-10',
    client: 'Private Client',
    size: '450 sqm',
    description: 'Minimalist villa focusing on indoor-outdoor living and natural light.',
    challenge: 'Integrating large glass spans while maintaining thermal efficiency in the Harare climate.',
    solution: 'Used high-performance double glazing and strategic overhangs to manage solar gain.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    featured: true
  },
  {
    id: '3',
    title: 'Kuwadzana Family Home',
    slug: 'kuwadzana-family-home',
    category: 'Residential',
    location: 'Kuwadzana, Harare',
    completionDate: '2024-11-20',
    client: 'Growing Family',
    size: '320 sqm',
    description: 'Affordable yet stylish 4-bedroom home designed for a growing family.',
    challenge: 'Balancing budget constraints with quality finishes and modern amenities.',
    solution: 'Utilized cost-effective materials without compromising on structural integrity or aesthetic appeal.',
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    featured: false
  }
];

export const SERVICES: Service[] = [
  {
    id: 'res-const',
    title: 'Residential Construction',
    slug: 'residential-construction',
    icon: 'Home',
    shortDescription: 'Custom homes, luxury villas, and high-end renovations.',
    fullDescription: 'We specialize in creating bespoke residential spaces that reflect our clients\' lifestyles. From initial ground-breaking to the final coat of paint, our team ensures every detail is executed with precision.',
    process: ['Initial Consultation', 'Site Analysis', 'Budgeting', 'Construction', 'Handover'],
    features: ['Custom Home Building', 'Luxury Renovations', 'Extensions', 'Interior Finishing']
  },
  {
    id: 'prop-dev',
    title: 'Residential Development',
    slug: 'residential-development',
    icon: 'Map',
    shortDescription: 'Land development, feasibility studies, and residential projects.',
    fullDescription: 'We partner with investors and landowners to develop quality residential properties in Zimbabwe\'s growing communities.',
    process: ['Land Acquisition', 'Market Research', 'Approvals', 'Development', 'Sales/Leasing'],
    features: ['Residential Estates', 'Housing Projects', 'Feasibility Advisory']
  },
  {
    id: 'sustain-build',
    title: 'Sustainable Building',
    slug: 'sustainable-building',
    icon: 'Leaf',
    shortDescription: 'Green construction, energy efficiency, and eco-friendly solutions.',
    fullDescription: 'Leading Zimbabwe\'s transition to sustainable residential construction with innovative green building practices that reduce environmental impact while delivering superior performance.',
    process: ['Energy Audit', 'Sustainable Design', 'Material Selection', 'Green Construction', 'Certification'],
    features: ['Solar Integration', 'Rainwater Harvesting', 'Energy Efficient Design', 'Waste Reduction', 'Green Materials']
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Tendai Ndlovu',
    role: 'Managing Director',
    bio: 'With over 20 years of experience in the Zimbabwean construction sector, Tendai leads Hipavalley with a focus on quality and innovation.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    linkedin: '#'
  },
  {
    id: '2',
    name: 'Sarah Mutasa',
    role: 'Head of Projects',
    bio: 'Sarah is a certified Project Manager who ensures all Hipavalley projects are delivered on time and within budget.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    linkedin: '#'
  }
];

export const JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Senior Project Manager',
    department: 'Construction',
    type: 'Full-time',
    location: 'Harare',
    description: 'We are looking for a seasoned PM to lead our large-scale commercial builds.',
    requirements: ['10+ years experience', 'Degree in Civil Engineering', 'ZBCA registration'],
    deadline: '2026-04-30'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Sustainable Building Trends in Harare',
    slug: 'sustainable-building-trends-harare',
    excerpt: 'How green materials are changing the landscape of Zimbabwean construction.',
    content: 'Full content goes here...',
    author: 'Tendai Ndlovu',
    date: '2026-03-10',
    category: 'Sustainability',
    imageUrl: 'https://images.unsplash.com/photo-1518005020480-383301028020?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min'
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'How long does a typical residential build take?',
    answer: 'A standard custom home usually takes between 8 to 14 months depending on complexity and site conditions.',
    category: 'Residential'
  },
  {
    question: 'Are you registered with the ZBCA?',
    answer: 'Yes, Hipavalley is a proud member of the Zimbabwe Building Contractors Association.',
    category: 'General'
  }
];
