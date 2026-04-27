// ════════════════════════════════════════
// 📄 src/lib/constants.js
// ════════════════════════════════════════

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// ── Niveaux de formation ─────────────────
export const LEVELS = [
  { value: 'all',           label: 'All Levels' },
  { value: 'debutant',      label: 'Beginner' },
  { value: 'intermediaire', label: 'Intermediate' },
  { value: 'avance',        label: 'Advanced' },
];

// ── Statuts de formation / leçon ─────────
export const STATUSES = [
  { value: 'all',       label: 'All Status' },
  { value: 'published', label: 'Published' },
  { value: 'draft',     label: 'Draft' },
];

// ── Rôles utilisateurs ───────────────────
export const ROLES = [
  { value: 'all',        label: 'All Roles' },
  { value: 'admin',      label: 'Admin' },
  { value: 'apprenant',  label: 'Learner' },
  { value: 'instructor', label: 'Instructor' },
];

// ── Types de questions quiz ───────────────
export const QUESTION_TYPES = [
  { value: 'QCM',       label: 'QCM' },
  { value: 'VRAI_FAUX', label: 'True / False' },
];

// ── Navigation sidebar ───────────────────
export const NAV_ITEMS = [
  { href: '/admin',            label: 'Dashboard' },
  { href: '/admin/formations', label: 'Courses' },
  { href: '/admin/users',      label: 'Users' },
  { href: '/admin/quiz',       label: 'Quizzes' },
  { href: '/admin/analytics',  label: 'Analytics' },
  { href: '/admin/settings',   label: 'Settings' },
];
