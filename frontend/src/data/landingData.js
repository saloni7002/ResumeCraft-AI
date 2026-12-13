import {
  FileEdit,
  Target,
  Wand2,
  Printer,
  Cpu,
  Palette,
  Layers,
} from 'lucide-react'

// Top summary cards showing verified frontend technologies
export const STACK_STATS = [
  {
    id: 'react-vite',
    label: 'Frontend Core',
    value: 'React + Vite',
    detail: 'JavaScript setup ready',
    icon: Cpu,
  },
  {
    id: 'tailwind',
    label: 'Styling System',
    value: 'Tailwind CSS',
    detail: 'Emerald Professional theme',
    icon: Palette,
  },
  {
    id: 'icons',
    label: 'UI Architecture',
    value: 'Lucide + Modular',
    detail: 'Clean reusable components',
    icon: Layers,
  },
]

// Core product capabilities presented on the initial landing page

export const PLATFORM_FEATURES = [
  {
    id: 'structured-editor',
    title: 'Structured Resume Builder',
    description:
      'Organize experience, education, projects, and technical skills in a structured workspace.',
    status: 'UI Ready',
    icon: FileEdit,
  },
  {
    id: 'ats-matching',
    title: 'ATS Match Insights',
    description:
      'Identify relevant skills and keywords from the target job description and improved bullet point.',
    status: 'Implemented',
    icon: Target,
  },
  {
    id: 'ai-tailoring',
    title: 'Smart Bullet Tailoring',
    description:
      'Improve resume bullet points using Groq AI with professional action verbs and keyword analysis.',
    status: 'Verified',
    icon: Wand2,
  },
  {
    id: 'clean-export',
    title: 'Executive Layout Preview',
    description:
      'Balanced typography, clean spacing, and recruiter-friendly visual hierarchy.',
    status: 'Preview Active',
    icon: Printer,
  },
]


// Setup checklist items shown to confirm the Phase 1 foundation
export const SETUP_CHECKLIST = [
  {
    id: 'vite',
    title: 'Vite JavaScript project scaffolded in frontend/',
    done: true,
  },
  {
    id: 'tailwind',
    title: 'Tailwind CSS configured via @tailwindcss/vite plugin',
    done: true,
  },
  {
    id: 'lucide',
    title: 'Lucide React icon library installed and rendering',
    done: true,
  },
  {
    id: 'theme',
    title: 'Emerald Professional palette applied across layout & cards',
    done: true,
  },
  {
  id: 'backend',
  title: 'FastAPI backend & Groq API integration tested locally',
  done: true,
  },
]

// Theme color swatches displayed for easy beginner reference
export const THEME_SWATCHES = [
  { name: 'Background', hex: '#F8FAF7' },
  { name: 'Sidebar', hex: '#123C32' },
  { name: 'Primary', hex: '#168568' },
  { name: 'Accent', hex: '#20A67A' },
  { name: 'Cards', hex: '#FFFFFF' },
  { name: 'Text', hex: '#1F2937' },
]
