import {
  BookOpen,
  BrainCircuit,
  Briefcase,
  Code2,
  Cpu,
  Sigma,
  Target,
  Wrench,
} from 'lucide-react';

export const CATEGORIES = [
  {
    name: 'Engineering',
    blurb: 'Core engineering texts, lab manuals and references',
    icon: Wrench,
    tone: { from: '#142B4A', to: '#1F4370', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Computer Science',
    blurb: 'Algorithms, networks, operating systems and databases',
    icon: Cpu,
    tone: { from: '#0E2A3A', to: '#155069', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Artificial Intelligence',
    blurb: 'Machine learning, deep learning and intelligent systems',
    icon: BrainCircuit,
    tone: { from: '#1B1440', to: '#3C2A6B', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Programming',
    blurb: 'Python, Java and hands-on coding practice',
    icon: Code2,
    tone: { from: '#0B3B36', to: '#126A5A', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Mathematics',
    blurb: 'Calculus, algebra and engineering mathematics',
    icon: Sigma,
    tone: { from: '#3B1B2E', to: '#6B2C43', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Business',
    blurb: 'Management, marketing and personal finance',
    icon: Briefcase,
    tone: { from: '#1F3322', to: '#3C5A32', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Competitive Exams',
    blurb: 'Aptitude, reasoning and exam preparation',
    icon: Target,
    tone: { from: '#3A2A10', to: '#6B4E14', ink: '#FFFFFF', accent: '#F59E0B' },
  },
  {
    name: 'Fiction and Novels',
    blurb: 'Stories, classics and books worth reading twice',
    icon: BookOpen,
    tone: { from: '#2A1B3D', to: '#4B2E63', ink: '#FFFFFF', accent: '#F59E0B' },
  },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

const FALLBACK_TONE = { from: '#142B4A', to: '#244B78', ink: '#FFFFFF', accent: '#F59E0B' };

export const categoryTone = (name) =>
  CATEGORIES.find((c) => c.name === name)?.tone ?? FALLBACK_TONE;

export const DEGREES = ['B.Tech', 'B.E.', 'B.Sc', 'B.C.A', 'M.Tech', 'M.C.A', 'MBA', 'B.Com'];

export const BRANCHES = [
  'Artificial Intelligence and Data Science',
  'Computer Science and Engineering',
  'Information Technology',
  'Electronics and Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
];

export const SEMESTERS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const CONDITIONS = ['Like New', 'Good', 'Acceptable'];