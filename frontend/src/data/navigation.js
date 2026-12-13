import {
  LayoutDashboard,
  FileText,
  ScanSearch,
  Sparkles,
  LayoutTemplate,
} from 'lucide-react'

// Sidebar navigation items for the ResumeCraft AI workspace
export const NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    badge: 'Active',
  },
  {
    id: 'builder',
    label: 'Resume Builder',
    icon: FileText,
    badge: 'Soon',
  },
  {
    id: 'analyzer',
    label: 'ATS Analyzer',
    icon: ScanSearch,
    badge: 'Soon',
  },
  {
    id: 'enhancer',
    label: 'AI Enhancer',
    icon: Sparkles,
    badge: 'Ready',
  },
  {
    id: 'templates',
    label: 'Templates',
    icon: LayoutTemplate,
    badge: 'Soon',
  },
]
