// ════════════════════════════════════════
// 📄 src/lib/mockData.js
// ════════════════════════════════════════

// ── Admin profile ────────────────────────
export const adminProfile = {
  name: 'Dr. Amadou Ba',
  role: 'Senior Admin',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8FraP03bTq-ngfuNwsygUbQOf6MONXsVadVMGQo4lgPPantED8zIC3Hw4mmqQQhiM3fzfIeRket7T8sxIzhZ__9Y3SVwXF7bG1NIVPFbArdoMHvhWD5r35QyP9p4gmsQ7a4zIOW5p28w6KT3gi42UcRTcCdmz1zshYmUfAD8sez2O2e6Fk1s01JH3DTLwbmnvoLjoy1adQYM-VsZLxYBKCuUe8e4l_75N5WLdp9tIhYTR5Bui37fn_rV8-J1p9lUgJSah1dFrBN0',
};

// ── Dashboard stats ──────────────────────
export const dashboardStats = [
  { id: 1, label: 'Total Courses',   value: 42,    icon: 'GraduationCap', color: 'slate' },
  { id: 2, label: 'Active Students', value: 1284,  icon: 'Users',         color: 'slate' },
  { id: 3, label: 'Published',       value: 38,    icon: 'CheckCircle',   color: 'primary' },
  { id: 4, label: 'Drafts',          value: 4,     icon: 'FileEdit',      color: 'secondary' },
];

// ── Registration chart data ───────────────
export const registrationChartData = [
  { month: 'JAN', value: 24, height: 'h-24' },
  { month: 'FEB', value: 32, height: 'h-32' },
  { month: 'MAR', value: 48, height: 'h-48' },
  { month: 'APR', value: 40, height: 'h-40' },
  { month: 'MAY', value: 56, height: 'h-56', active: true },
  { month: 'JUN', value: 16, height: 'h-16' },
];

// ── Latest courses (dashboard) ───────────
export const latestCourses = [
  {
    id: 1,
    title: 'Advanced Data Structures',
    students: 248,
    status: 'LIVE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMIi00c2wxRcpDwOBEfKjQZSiUGP2ewmynkNzyV_0BIhk1_M9WoOVagAO_9t_ErLCJjbOjTn71EPvWm8wBNTYRIOUYanOe_pO4xns0IubkQRW2-3MLjl8H2FKDJP4CfPmaU_Gb9qCgIZvuftQl-KEzl3ZBiJRur4eBeIK8wIvnUH16LOmAroJe1u6bSX8p4U4wnjfiigfxKJOz9rt64iiUdwcNerY-80HSpl99S0NoKVJvtgGrwHetDFPnOuktqzRwQyWy9HHxDc4',
  },
  {
    id: 2,
    title: 'Cybersecurity Fundamentals',
    students: 182,
    status: 'LIVE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAxlkXgs8rwNPEjQRE_hTJglXS2iui1OeKkLlSqrs8rgTEiHRaB-3200HHPz-oIUup0QnB-TRNWO6ihZ6neUeDdfYc0j1gQc5hiP9K_z99S9J21MUjuRF7BKColljCp6Ez1e-Qej8PCcLE1rl1nBwsYr4q1m-oKpaUQiDFBf2JKxIzjGWeTgMCSj_uFdDerlcAn4dU7gdrr_0w1BTWuTUooriWrgL6WMqoOHdC3SfyUao4gZwG-untBdVaIJN8UaYPLsn_U7yanCk',
  },
  {
    id: 3,
    title: 'React Masterclass',
    students: 312,
    status: 'DRAFT',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJjYMMFiQpAPauNc0TsYM_6aKN0BcNiyDW6BIOwSyFdlbGzP_tw1hTBFd53-LVH89PAu18W9B06S9K5xEq-2-PMZV8jbbdxXyS1cf1JPhSbFdKdEvpZFHxkQQg673PQ6tV-M5cnZ-3XhhDo2yqI8ALyB1BkO78Cqk9rxQXPg3wYRam6OZ58XtD_tQluJBXEgIHN9-y38khZY8suYnBETNoMQHuaWGvl-XzKj2puZDAdjfvPqkOnkPG6tev3OowAP8tMU7zyrOqiQE',
  },
  {
    id: 4,
    title: 'UX Case Study Design',
    students: 95,
    status: 'LIVE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOVDRBGvA-c5ap9copvSsIWr6xxFiPPXt4RGIebpIiTtwdeI2DBiw9X1-pxbdvly4-80rpJfKsKF1k_O2qzI0vXCF96d6ITKnK1T67yvsMPTSW1CJsEBDgB9EkAhQbO7my-tdzkWeY2DUaE7shQdfmOxC4rGnISV0EbjpINlDJnrHY4cIp-ydUJ7FPZYYiitK5uUWnO2fnEpQ-RUt5yUSsCNw6ote75EaGnbSN3eNLzY9of91sr_SS4N5gaW1clXxibWDGZ8CpAg4',
  },
  {
    id: 5,
    title: 'Python for Beginners',
    students: 421,
    status: 'LIVE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBa4uxvWhCmFdAH9CXTDKMeAjYFNMSIw5fUD7n5zQKz28JebFdDqud7FFvZDDE3OuvBZV-XsCgDbWf1PPOb1S4X5BwM--1fctrKFkPGFXQSWGSLRhXL0tiGuBaCVfiWp97pMf2mMCstREqsYeSPP86Cj7BV9LOlGThYdJhLCTMLyryK05z4pipkCadrI5ALr1kF3twSdVlNQuxNc4pheu5LbOPp4MwnVX9NTysHB8qoFiwNuamPmAQuAuNuPcHD0KxoPdf5pFdjPCk',
  },
];

// ── Recent activity ──────────────────────
export const recentActivity = [
  {
    id: 1,
    user: { name: 'Moussa Sylla',   initials: 'MS', color: 'primary',   avatar: null },
    action: 'Enrolled in',
    course: 'React Masterclass',
    date: 'Today, 10:45 AM',
  },
  {
    id: 2,
    user: { name: 'Fatou Diop',     initials: 'FD', color: 'secondary', avatar: null },
    action: 'Completed Quiz',
    course: 'Advanced Data Structures',
    date: 'Today, 09:12 AM',
  },
  {
    id: 3,
    user: {
      name: 'Jean-Luc Mbarga', initials: 'JL', color: null,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn5k1pfYpIh2C3hVP01iFsveiTyy_0-kpIhVml2qfa3r_GtVKG7hVSLDez4WP48vyJMqJTmluhciVsEYj5Bmv3QoBJr4t4d0k1fHWR3hpfnl1uSSYXjNd_WP6762uPkwHy9QrUcMQlaDKLF7MeFOWeZF5r-mYMYvSg1g3DZqRPUMgu3VyTPvv0IWjsd-_rnPd-ZWJVy9_hiFXN3dfajb9CF0ZRYf1pekpn-96i63jLYhZyWsf6XeckpmjWomsrGgG12bRAgM0cyZ8',
    },
    action: 'New Registration',
    course: 'UX Case Study Design',
    date: 'Yesterday, 04:30 PM',
  },
  {
    id: 4,
    user: { name: 'Alice Bemba',    initials: 'AB', color: 'tertiary',  avatar: null },
    action: 'Left a Review',
    course: 'Python for Beginners',
    date: 'Yesterday, 02:15 PM',
  },
  {
    id: 5,
    user: { name: 'Koffi Traore',   initials: 'KT', color: 'slate',    avatar: null },
    action: 'Updated Profile',
    course: '—',
    date: 'Yesterday, 11:00 AM',
  },
];

// ── Formations list ──────────────────────
export const mockFormations = [
  {
    id: 1,
    title: 'Advanced Web Architectures',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMIi00c2wxRcpDwOBEfKjQZSiUGP2ewmynkNzyV_0BIhk1_M9WoOVagAO_9t_ErLCJjbOjTn71EPvWm8wBNTYRIOUYanOe_pO4xns0IubkQRW2-3MLjl8H2FKDJP4CfPmaU_Gb9qCgIZvuftQl-KEzl3ZBiJRur4eBeIK8wIvnUH16LOmAroJe1u6bSX8p4U4wnjfiigfxKJOz9rt64iiUdwcNerY-80HSpl99S0NoKVJvtgGrwHetDFPnOuktqzRwQyWy9HHxDc4',
    category: 'Development',
    level: 'Advanced',
    enrolled: 1240,
    status: 'published',
    updatedAt: '2 days ago',
  },
  {
    id: 2,
    title: 'Digital Marketing Essentials',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAxlkXgs8rwNPEjQRE_hTJglXS2iui1OeKkLlSqrs8rgTEiHRaB-3200HHPz-oIUup0QnB-TRNWO6ihZ6neUeDdfYc0j1gQc5hiP9K_z99S9J21MUjuRF7BKColljCp6Ez1e-Qej8PCcLE1rl1nBwsYr4q1m-oKpaUQiDFBf2JKxIzjGWeTgMCSj_uFdDerlcAn4dU7gdrr_0w1BTWuTUooriWrgL6WMqoOHdC3SfyUao4gZwG-untBdVaIJN8UaYPLsn_U7yanCk',
    category: 'Marketing',
    level: 'Beginner',
    enrolled: 0,
    status: 'draft',
    updatedAt: 'yesterday',
  },
  {
    id: 3,
    title: 'UI/UX Masterclass',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJjYMMFiQpAPauNc0TsYM_6aKN0BcNiyDW6BIOwSyFdlbGzP_tw1hTBFd53-LVH89PAu18W9B06S9K5xEq-2-PMZV8jbbdxXyS1cf1JPhSbFdKdEvpZFHxkQQg673PQ6tV-M5cnZ-3XhhDo2yqI8ALyB1BkO78Cqk9rxQXPg3wYRam6OZ58XtD_tQluJBXEgIHN9-y38khZY8suYnBETNoMQHuaWGvl-XzKj2puZDAdjfvPqkOnkPG6tev3OowAP8tMU7zyrOqiQE',
    category: 'Design',
    level: 'Intermediate',
    enrolled: 842,
    status: 'published',
    updatedAt: '5 days ago',
  },
  {
    id: 4,
    title: 'Python for Data Science',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBa4uxvWhCmFdAH9CXTDKMeAjYFNMSIw5fUD7n5zQKz28JebFdDqud7FFvZDDE3OuvBZV-XsCgDbWf1PPOb1S4X5BwM--1fctrKFkPGFXQSWGSLRhXL0tiGuBaCVfiWp97pMf2mMCstREqsYeSPP86Cj7BV9LOlGThYdJhLCTMLyryK05z4pipkCadrI5ALr1kF3twSdVlNQuxNc4pheu5LbOPp4MwnVX9NTysHB8qoFiwNuamPmAQuAuNuPcHD0KxoPdf5pFdjPCk',
    category: 'Data Science',
    level: 'Beginner',
    enrolled: 2105,
    status: 'published',
    updatedAt: '1 week ago',
  },
];

// ── Quiz list ────────────────────────────
export const mockQuizzes = [
  {
    id: 1,
    title: 'Fundamentals of FinTech',
    course: 'Modern Banking Systems',
    lesson: 'History of Ledgering',
    questions: 20,
    minScore: 75,
    createdAt: '2 days ago',
  },
  {
    id: 2,
    title: 'Agro-Tech Principles',
    course: 'Sustainable Farming',
    lesson: 'Smart Irrigation',
    questions: 15,
    minScore: 80,
    createdAt: '1 week ago',
  },
  {
    id: 3,
    title: 'Web Dev Mastery',
    course: 'Front-End Architecture',
    lesson: 'React State Hooks',
    questions: 30,
    minScore: 70,
    createdAt: '2 weeks ago',
  },
  {
    id: 4,
    title: 'Critical Care Basics',
    course: 'Healthcare Training',
    lesson: 'Triage Procedures',
    questions: 25,
    minScore: 90,
    createdAt: '3 days ago',
  },
];

// ── Quiz stats ───────────────────────────
export const quizStats = [
  { label: 'Total Quizzes',  value: 142,     suffix: '' },
  { label: 'Avg. Pass Rate', value: 78.4,    suffix: '%' },
  { label: 'Submissions',    value: 3920,    suffix: '' },
  { label: 'Needs Review',   value: 12,      suffix: '' },
];

// ── Users list ───────────────────────────
export const mockUsers = [
  {
    id: 1,
    name: 'Ndeye Marie',
    email: 'ndeye.marie@sahel.edu',
    role: 'admin',
    courses: 12,
    status: 'active',
    joinedAt: 'Oct 24, 2023',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn5k1pfYpIh2C3hVP01iFsveiTyy_0-kpIhVml2qfa3r_GtVKG7hVSLDez4WP48vyJMqJTmluhciVsEYj5Bmv3QoBJr4t4d0k1fHWR3hpfnl1uSSYXjNd_WP6762uPkwHy9QrUcMQlaDKLF7MeFOWeZF5r-mYMYvSg1g3DZqRPUMgu3VyTPvv0IWjsd-_rnPd-ZWJVy9_hiFXN3dfajb9CF0ZRYf1pekpn-96i63jLYhZyWsf6XeckpmjWomsrGgG12bRAgM0cyZ8',
  },
  {
    id: 2,
    name: 'Kofi Owusu',
    email: 'kofi.owusu@academy.com',
    role: 'apprenant',
    courses: 4,
    status: 'active',
    joinedAt: 'Jan 12, 2024',
    avatar: null,
  },
  {
    id: 3,
    name: 'Sarah Bocoum',
    email: 'bocoum.s@edu.sn',
    role: 'instructor',
    courses: 28,
    status: 'inactive',
    joinedAt: 'Feb 05, 2024',
    avatar: null,
  },
];

// ── Role distribution (users page) ───────
export const roleDistribution = [
  { role: 'Learners',    percentage: 70, color: '#006e2f' },
  { role: 'Instructors', percentage: 20, color: '#fdc425' },
  { role: 'Admins',      percentage: 10, color: '#b91a24' },
];
