# EduPlattform Admin — Journal de bord complet

> **Projet :** `back-eduplatform-app`
> **Stack :** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · Lucide React
> **Objectif :** Construire l'interface d'administration complète d'EduPlattform à partir des visuels Stitch fournis, en respectant un design system strict et une architecture Next.js modulaire.

---

## 🏗️ Contexte & Architecture

### Projets du workspace
| Dossier | Rôle |
|---|---|
| `c:/projet-formation/api-eduplatform-app` | API Laravel (backend — terminé) |
| `c:/projet-formation/back-eduplatform-app` | **Ce projet** — Frontend admin Next.js |
| `c:/Users/LONOVO/Desktop/app` | Frontend apprenant/visiteur Next.js (séparé) |

### Décisions d'architecture prises
- **Pas de page login dans ce projet** — l'auth est partagée avec le frontend apprenant
- **Pas de segment `[moduleId]`** dans les URL de leçons (simplifié : `/formations/[id]/lecons/[leconId]/edit`)
- **Mock data** pendant le développement UI, hooks prêts pour l'intégration API Sanctum
- **`'use client'`** uniquement sur les composants interactifs (filtres, animations), les autres sont Server Components
- **Layout admin unique** dans `src/app/admin/layout.jsx` — sidebar + topbar injectés une seule fois, jamais dans les pages
- **Alias `@/`** → `src/` configuré dans `jsconfig.json`

### Design System "The Elevated Scholar Admin"
| Token | Valeur |
|---|---|
| `--color-primary` | `#006e2f` (vert foncé) |
| `--color-primary-container` | `#22c55e` (vert vif) |
| `--color-secondary` | `#785a00` (ambre) |
| `--color-secondary-container` | `#fdc425` (jaune) |
| `--color-tertiary` | `#b91a24` (rouge) |
| `--color-surface` | `#f8f9ff` (fond général) |
| `--color-on-surface` | `#121c2a` (texte principal) |
| Font headline | Inter (700/800) |
| Font body | Plus Jakarta Sans (400/500/600) |
| Ombre premium | `32px 0 64px -20px rgba(18,28,42,0.06)` |

### Visuels Stitch disponibles
| Dossier source | Screen | Route cible | État |
|---|---|---|---|
| `admin_dashboard_eduplattform/` | `screen.png` | `/admin` | ✅ |
| `manage_courses_admin_center/` | `screen.png` | `/admin/formations` | ✅ |
| `edit_course_admin_center/` | `screen.png` | `/admin/formations/nouvelle` + `[id]/edit` | ⬜ |
| `edit_lesson_admin_center/` | `screen.png` | `/admin/formations/[id]/lecons/[leconId]/edit` | ⬜ |
| `quiz_management_admin_center/` | `screen.png` | `/admin/quiz` | ⬜ |
| `edit_quiz_admin_center/` | `screen.png` | `/admin/quiz/[id]/edit` | ⬜ |
| `user_management_admin_center/` | `screen.png` | `/admin/users` | ⬜ |
| `contactez_nous_eduplattform/` | `screen.png` | (frontend visiteur — hors scope admin) | ⬜ |

---

## ✅ PHASE 1 — Setup & Fondations (TERMINÉ)

### 1.1 Configuration initiale du projet

| Fichier | Description | Détails |
|---|---|---|
| `next.config.mjs` | Config Next.js | Domaines images : `lh3.googleusercontent.com`, `images.unsplash.com` |
| `jsconfig.json` | Alias chemin | `@/*` → `./src/*` |
| `src/app/layout.js` | Layout racine HTML | `<html lang="fr">`, suppression Geist, import `globals.css` |
| `src/app/globals.css` | Design system global | `@theme` Tailwind v4 : 30+ tokens couleurs, 4 tokens fonts, 3 tokens ombres, classes utilitaires `.hero-gradient`, `.dot-mask` |

### 1.2 Données & Constantes

| Fichier | Contenu |
|---|---|
| `src/lib/constants.js` | `LEVELS`, `STATUSES`, `ROLES`, `QUESTION_TYPES`, `NAV_ITEMS`, `API_BASE_URL` |
| `src/lib/mockData.js` | `adminProfile`, `dashboardStats`, `registrationChartData`, `latestCourses`, `recentActivity`, `mockFormations`, `mockQuizzes`, `quizStats`, `mockUsers`, `roleDistribution` |

### 1.3 Layout commun (partagé par toutes les pages admin)

| Fichier | Description |
|---|---|
| `src/components/layout/AdminSidebar.jsx` | Sidebar fixe `w-64`, navigation avec `usePathname` (item actif = `bg-emerald-50 + translate-x-1 + rounded-r-full`), 6 items nav + Logout, Lucide icons |
| `src/components/layout/AdminTopbar.jsx` | Topbar `h-20` glassmorphism (`backdrop-blur-xl`), search bar arrondie, Bell + Grid icons, profil avec `next/image` + nom + rôle |
| `src/app/admin/layout.jsx` | Wrapper admin : `AdminSidebar` fixe + zone droite `ml-64` (`AdminTopbar` + `<main>`) ; `metadata` avec `robots: noindex` |

---

## ✅ PHASE 2 — Page Dashboard `/admin` (TERMINÉ)

Visuel source : `admin_dashboard_eduplattform/screen.png` + `code.html`

### Composants créés

| Fichier | Rôle | Points notables |
|---|---|---|
| `src/components/dashboard/StatsRow.jsx` | 4 cartes stats (Total Courses, Active Students, Published, Drafts) | Compteur animé `useEffect` (0 → valeur en 1.5s), stagger Framer Motion `staggerChildren: 0.1`, ghost icon en arrière-plan, `whileHover y:-2` |
| `src/components/dashboard/RegistrationChart.jsx` | Bar chart enregistrements 6 mois | Barres `scaleY` Framer Motion depuis le bas, barre MAY active en `bg-primary-container`, select période |
| `src/components/dashboard/LatestCourses.jsx` | Liste 5 dernières formations | `next/image`, badge LIVE (vert) / DRAFT (ambre), lien "View All" |
| `src/components/dashboard/RecentActivity.jsx` | Tableau activité récente | Avatars initiales colorées ou photo, bouton "Show More / Show Less" avec `ChevronDown` rotatif, `usePathname` |

### Page assemblée

| Fichier | Rôle |
|---|---|
| `src/app/admin/page.jsx` | Header (date dynamique + boutons Help/Create New), `StatsRow`, grid `6+4` (Chart + Courses), `RecentActivity` |

---

## ✅ PHASE 3 — Page Manage Courses `/admin/formations` (TERMINÉ)

Visuel source : `manage_courses_admin_center/screen.png` + `code.html`

### Composants créés

| Fichier | Rôle | Points notables |
|---|---|---|
| `src/components/formations/FormationStatsRow.jsx` | 4 stats (Total Courses 124, Active Students 3842, Revenue XAF 2.4M, Completion 76.4%) | Bordure gauche colorée (`border-l-4`) selon la couleur du stat, barre de progression pour Completion Rate, `TrendingUp` icon pour le +12% |
| `src/components/formations/FormationSearchFilter.jsx` | Barre de filtres | Search input avec icône absolue, select Levels, select Status, bouton Reset avec `RotateCcw`, callbacks `onSearch/onLevel/onStatus/onReset` |
| `src/components/formations/FormationTable.jsx` | Table formations complète | `motion.tr` avec `stagger` d'entrée, hover `bg-emerald-50/30`, actions (Edit link + Delete button) visibles au `group-hover`, badge statut Published/Draft, pagination avec page active en `hero-gradient`, `next/image` pour thumbnails |

### Page assemblée

| Fichier | Rôle |
|---|---|
| `src/app/admin/formations/page.jsx` | Header "Manage Courses" + bouton "Add New Course", filtrage local combiné (search + level + status) sur `mockFormations`, assemblage des 3 composants |

---

## 📋 PHASE 4 — Page Edit/Create Course (À FAIRE)

Visuel source : `edit_course_admin_center/screen.png` + `code.html`
Routes : `/admin/formations/nouvelle` (création) · `/admin/formations/[id]/edit` (édition)
> ⚠️ Le même formulaire sert pour créer ET éditer — un seul composant `CourseForm` avec une prop `mode="create"|"edit"`

### Composants à créer

| Fichier | Rôle | Détails |
|---|---|---|
| `src/components/formations/CourseFoundationSection.jsx` | Colonne gauche principale | Input titre, textarea description courte, éditeur contenu riche (textarea stylé), select instructeur |
| `src/components/formations/CourseSidePanel.jsx` | Colonne droite (sticky) | Upload cover image (drag & drop zone), select catégorie, select niveau, input prix, input durée, toggle Published, toggle Featured |
| `src/components/formations/CurriculumBuilder.jsx` | Section curriculum | Wrapper accordéon modules + bouton "Add Module" |
| `src/components/formations/ModuleRow.jsx` | Ligne module dépliable | Input titre module, `ordre`, liste des leçons associées, bouton "Add Lesson", bouton supprimer module |
| `src/components/formations/LeconRow.jsx` | Ligne leçon dans un module | Titre leçon, durée, statut, lien "Edit Lesson" → `/admin/formations/[id]/lecons/[leconId]/edit` |
| `src/app/admin/formations/nouvelle/page.jsx` | Page création | `<CourseForm mode="create" />` |
| `src/app/admin/formations/[id]/edit/page.jsx` | Page édition | `<CourseForm mode="edit" courseId={params.id} />` |

---

## 📋 PHASE 5 — Page Edit Lesson (À FAIRE)

Visuel source : `edit_lesson_admin_center/screen.png` + `code.html`
Route : `/admin/formations/[id]/lecons/[leconId]/edit`

### Composants à créer

| Fichier | Rôle | Détails |
|---|---|---|
| `src/components/lecons/LeconDetailsCard.jsx` | Carte détails leçon | Input titre, textarea description, input durée estimée, toggle statut Published/Draft |
| `src/components/lecons/VideoContentCard.jsx` | Zone vidéo | Drag & drop upload vidéo + input URL externe (YouTube/Vimeo), aperçu thumbnail |
| `src/components/lecons/LearningResourcesCard.jsx` | Ressources pédagogiques | Liste fichiers attachés (PDF, ZIP…) + bouton "Add Resource" |
| `src/components/lecons/StudentPreviewPanel.jsx` | Panneau aperçu (colonne droite) | Simulation vue apprenant : titre leçon, vidéo preview, description, ressources — sticky |
| `src/app/admin/formations/[id]/lecons/[leconId]/edit/page.jsx` | Page édition leçon | Breadcrumb, layout 2 colonnes : détails/vidéo/ressources + aperçu |

---

## 📋 PHASE 6 — Page Quiz Management `/admin/quiz` (À FAIRE)

Visuel source : `quiz_management_admin_center/screen.png` + `code.html`

### Composants à créer

| Fichier | Rôle | Détails |
|---|---|---|
| `src/components/quiz/QuizStatsRow.jsx` | 4 stats quiz | Total Quizzes (142), Avg Pass Rate (78.4%), Submissions (3920), Needs Review (12) |
| `src/components/quiz/QuizSearchFilter.jsx` | Barre filtres | Search + filtre Course + filtre Status |
| `src/components/quiz/QuizTable.jsx` | Table quiz | Titre, cours lié, leçon liée, nb questions, score min, date création, actions (Edit, Delete) |
| `src/components/quiz/QuizAdminTip.jsx` | Bloc conseil bas de page | Encart vert "Pro Tip" + bloc "Quiz Bank Integration" avec CTA |
| `src/app/admin/quiz/page.jsx` | Page assemblée | Header + stats + filtres + table + tip |

---

## 📋 PHASE 7 — Page Edit Quiz `/admin/quiz/[id]/edit` (À FAIRE)

Visuel source : `edit_quiz_admin_center/screen.png` + `code.html`

### Composants à créer

| Fichier | Rôle | Détails |
|---|---|---|
| `src/components/quiz/QuizMetaCard.jsx` | En-tête quiz | Input titre quiz, select leçon liée, input score minimal de passage |
| `src/components/quiz/QuizStatPanel.jsx` | Panneau stats latéral | Carte verte "X Questions", temps estimé, taux de réussite moyen |
| `src/components/quiz/QuestionList.jsx` | Liste des questions | Mapping `QuestionCard`, bouton "Add Question" en bas |
| `src/components/quiz/QuestionCard.jsx` | Carte question | Accordéon expand/collapse, input texte question, select type (QCM/VRAI-FAUX), liste des réponses `ReponseOption` |
| `src/components/quiz/ReponseOption.jsx` | Option de réponse | Checkbox "correcte", input texte réponse, badge "CORRECT" vert si `est_correcte`, bouton supprimer |
| `src/app/admin/quiz/[id]/edit/page.jsx` | Page édition quiz | Breadcrumb, layout 2/3 + 1/3 (questions + panneau stat) |

---

## 📋 PHASE 8 — Page User Management `/admin/users` (À FAIRE)

Visuel source : `user_management_admin_center/screen.png` + `code.html`

### Composants à créer

| Fichier | Rôle | Détails |
|---|---|---|
| `src/components/users/UserSearchFilter.jsx` | Filtres utilisateurs | Search + All Roles + All Status + bouton "Export" + bouton "Add User" |
| `src/components/users/UserTable.jsx` | Table utilisateurs | Avatar photo ou initiales, nom + email, badge rôle (Admin/Instructor/Learner), nb cours, statut Active/Inactive, date inscription, actions (Edit, Delete) |
| `src/components/users/RoleDistributionChart.jsx` | Donut rôles | SVG ou CSS pur — Learners 70% vert, Instructors 20% ambre, Admins 10% rouge — légende inline |
| `src/components/users/ActivityChart.jsx` | Bar chart activité 30j | Barres journalières, survol tooltip |
| `src/components/users/SystemInsights.jsx` | Colonne insights (droite) | Wrapper : `RoleDistributionChart` + `ActivityChart` + métriques clés |
| `src/app/admin/users/page.jsx` | Page assemblée | Header + table (2/3) + insights (1/3) |

---

## 📋 PHASE 9 — Composants communs réutilisables (À FAIRE)

Ces composants seront extraits des pages précédentes une fois que les patterns se répètent.

| Fichier | Rôle | Utilisé par |
|---|---|---|
| `src/components/common/PageHeader.jsx` | Header de page (titre + sous-titre + bouton action) | Toutes les pages |
| `src/components/common/StatCard.jsx` | Carte stat générique (label + valeur + icône + accent) | Dashboard, Formations, Quiz, Users |
| `src/components/common/StatusBadge.jsx` | Badge PUBLISHED/DRAFT/LIVE/ADMIN/LEARNER/INSTRUCTOR | Formations, Users, Leçons |
| `src/components/common/ConfirmModal.jsx` | Modal confirmation suppression (`scale` Framer Motion) | Table formations, quiz, users |
| `src/components/common/Breadcrumb.jsx` | Fil d'Ariane (ex: Admin › Courses › Edit Lesson) | Pages d'édition |
| `src/components/common/EmptyState.jsx` | État vide (illustration + message + bouton CTA) | Tables sans résultats |
| `src/components/common/Pagination.jsx` | Pagination extraite de `FormationTable` | Formations, Quiz, Users |

---

## 📋 PHASE 10 — Hooks & Intégration API (À FAIRE)

Ces hooks remplaceront les `mockData` une fois l'API Laravel connectée.

| Fichier | Méthodes |
|---|---|
| `src/hooks/useFormations.js` | `useFormations()`, `useFormation(id)`, `createFormation()`, `updateFormation()`, `deleteFormation()` |
| `src/hooks/useModules.js` | `useModules(formationId)`, `createModule()`, `updateModule()`, `deleteModule()` |
| `src/hooks/useLecons.js` | `useLecons(moduleId)`, `useLecon(id)`, `updateLecon()`, `publishLecon()` |
| `src/hooks/useQuiz.js` | `useQuizzes()`, `useQuiz(id)`, `createQuiz()`, `addQuestion()`, `deleteQuestion()` |
| `src/hooks/useUsers.js` | `useUsers()`, `useUser(id)`, `updateUser()`, `deleteUser()` |
| `src/lib/api.js` | Client HTTP centralisé avec token Sanctum (`Authorization: Bearer`) |

### Variables d'environnement requises
```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## 📁 Arborescence cible complète

```
back-eduplatform-app/
├── docs/
│   └── PROGRESS.md                                    ← CE FICHIER
├── .env.local                                         ⬜ À créer
├── jsconfig.json                                      ✅
├── next.config.mjs                                    ✅
└── src/
    ├── app/
    │   ├── globals.css                                ✅
    │   ├── layout.js                                  ✅
    │   ├── page.js                                    (page d'accueil — non admin)
    │   └── admin/
    │       ├── layout.jsx                             ✅ Sidebar + Topbar
    │       ├── page.jsx                               ✅ Dashboard
    │       ├── formations/
    │       │   ├── page.jsx                           ✅ Manage Courses
    │       │   ├── nouvelle/
    │       │   │   └── page.jsx                       ⬜ Create Course
    │       │   └── [id]/
    │       │       ├── edit/
    │       │       │   └── page.jsx                   ⬜ Edit Course
    │       │       └── lecons/
    │       │           └── [leconId]/
    │       │               └── edit/
    │       │                   └── page.jsx           ⬜ Edit Lesson
    │       ├── quiz/
    │       │   ├── page.jsx                           ⬜ Quiz Management
    │       │   └── [id]/
    │       │       └── edit/
    │       │           └── page.jsx                   ⬜ Edit Quiz
    │       ├── users/
    │       │   └── page.jsx                           ⬜ User Management
    │       ├── analytics/
    │       │   └── page.jsx                           ⬜ Analytics (hors scope Stitch)
    │       └── settings/
    │           └── page.jsx                           ⬜ Settings (hors scope Stitch)
    ├── components/
    │   ├── layout/
    │   │   ├── AdminSidebar.jsx                       ✅
    │   │   └── AdminTopbar.jsx                        ✅
    │   ├── common/
    │   │   ├── PageHeader.jsx                         ⬜
    │   │   ├── StatCard.jsx                           ⬜
    │   │   ├── StatusBadge.jsx                        ⬜
    │   │   ├── ConfirmModal.jsx                       ⬜
    │   │   ├── Breadcrumb.jsx                         ⬜
    │   │   ├── EmptyState.jsx                         ⬜
    │   │   └── Pagination.jsx                         ⬜
    │   ├── dashboard/
    │   │   ├── StatsRow.jsx                           ✅
    │   │   ├── RegistrationChart.jsx                  ✅
    │   │   ├── LatestCourses.jsx                      ✅
    │   │   └── RecentActivity.jsx                     ✅
    │   ├── formations/
    │   │   ├── FormationStatsRow.jsx                  ✅
    │   │   ├── FormationSearchFilter.jsx              ✅
    │   │   ├── FormationTable.jsx                     ✅
    │   │   ├── CourseFoundationSection.jsx            ⬜
    │   │   ├── CourseSidePanel.jsx                    ⬜
    │   │   ├── CurriculumBuilder.jsx                  ⬜
    │   │   ├── ModuleRow.jsx                          ⬜
    │   │   └── LeconRow.jsx                           ⬜
    │   ├── lecons/
    │   │   ├── LeconDetailsCard.jsx                   ⬜
    │   │   ├── VideoContentCard.jsx                   ⬜
    │   │   ├── LearningResourcesCard.jsx              ⬜
    │   │   └── StudentPreviewPanel.jsx                ⬜
    │   ├── quiz/
    │   │   ├── QuizStatsRow.jsx                       ⬜
    │   │   ├── QuizSearchFilter.jsx                   ⬜
    │   │   ├── QuizTable.jsx                          ⬜
    │   │   ├── QuizAdminTip.jsx                       ⬜
    │   │   ├── QuizMetaCard.jsx                       ⬜
    │   │   ├── QuizStatPanel.jsx                      ⬜
    │   │   ├── QuestionList.jsx                       ⬜
    │   │   ├── QuestionCard.jsx                       ⬜
    │   │   └── ReponseOption.jsx                      ⬜
    │   └── users/
    │       ├── UserSearchFilter.jsx                   ⬜
    │       ├── UserTable.jsx                          ⬜
    │       ├── RoleDistributionChart.jsx              ⬜
    │       ├── ActivityChart.jsx                      ⬜
    │       └── SystemInsights.jsx                     ⬜
    ├── hooks/
    │   ├── useFormations.js                           ⬜
    │   ├── useModules.js                              ⬜
    │   ├── useLecons.js                               ⬜
    │   ├── useQuiz.js                                 ⬜
    │   └── useUsers.js                               ⬜
    └── lib/
        ├── api.js                                     ⬜
        ├── constants.js                               ✅
        └── mockData.js                                ✅
```

---

## 🔢 Progression globale

| Phase | Pages / Composants | Statut |
|---|---|---|
| Phase 1 — Setup & Config | 5 fichiers | ✅ 100% |
| Phase 2 — Dashboard | 5 fichiers | ✅ 100% |
| Phase 3 — Manage Courses | 4 fichiers | ✅ 100% |
| Phase 4 — Create/Edit Course | 7 fichiers | ⬜ 0% |
| Phase 5 — Edit Lesson | 5 fichiers | ⬜ 0% |
| Phase 6 — Quiz Management | 5 fichiers | ⬜ 0% |
| Phase 7 — Edit Quiz | 6 fichiers | ⬜ 0% |
| Phase 8 — User Management | 6 fichiers | ⬜ 0% |
| Phase 9 — Composants communs | 7 fichiers | ⬜ 0% |
| Phase 10 — Hooks & API | 6 fichiers | ⬜ 0% |
| **TOTAL** | **56 fichiers** | **14/56 = 25%** |

---

## 🔧 Commandes utiles

```bash
# Installation des dépendances
npm install framer-motion lucide-react

# Lancer le serveur de développement
npm run dev
# → http://localhost:3000/admin

# Build de production
npm run build
```

---

## 📌 Règles de code à respecter

1. **`'use client'`** uniquement sur les composants avec hooks React ou Framer Motion
2. **Pas de logique métier dans les pages** — les pages assemblent des composants
3. **`next/image`** pour toutes les images (jamais `<img>`)
4. **`next/link`** pour toutes les navigations (jamais `<a href>` hors document)
5. **Imports en haut du fichier**, jamais au milieu
6. **Tailwind v4** : classes custom via `@theme` dans `globals.css`, pas de `tailwind.config.js`
7. **Framer Motion** : variantes dans la meme section que le composant, `viewport={{ once: false }}` pour rejouer les animations
8. **Accessibilité** : `aria-label` sur tous les boutons icônes, `aria-current="page"` sur le lien actif, `scope="col"` sur les `<th>`
