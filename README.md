# EduPlatform — Admin Dashboard

Administration interface for **EduPlatform**, an e-learning platform. This application provides the back-office interface used to manage learning content and platform operations. It is built with Next.js, React and Tailwind CSS and communicates with a companion Laravel API.

> **Project status:** This repository contains implemented dashboard and course-management screens, with additional modules and API integration documented as work in progress. The progress log is available in [docs/PROGRESS.md](docs/PROGRESS.md).

## Screenshots

The repository includes interface captures in the `admina/` directory:

| Dashboard | Course management |
|---|---|
| ![Admin dashboard](admina/dash.png) | ![Manage courses](admina/manage_course.png) |

| Create course | Edit lesson |
|---|---|
| ![Create course](admina/create_cours.png) | ![Edit lesson](admina/edit_lecon.png) |

Additional captures: [user management](admina/manage_user.png), [quiz management](admina/quiz_manage.png), and [quiz editor](admina/quiz_edit.png).

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** JavaScript (JSX)

## Features

The repository's progress notes describe the following implemented or integrated areas:

- Admin dashboard interface with summary cards, charts, recent courses and activity.
- Course listing interface with search, filters, status indicators and actions.
- Course creation and editing workflows.
- Reusable layout with admin sidebar and top navigation.
- API client and React hooks for authentication and course management.
- Integration with the Laravel API for course operations.

Other areas such as lesson editing, quiz management, user management and complete dashboard analytics are documented as planned or ongoing. See [the progress log](docs/PROGRESS.md) for details.

## Related repository

The Laravel API is maintained separately:

https://github.com/Jiraya23/api-eduplatform-app

The learner-facing frontend is also maintained in a separate repository:

https://github.com/Jiraya23/front-eduplatform-app

## Requirements

- Node.js (current LTS recommended)
- npm

## Installation

**Security prerequisite:** this repository previously contained a suspicious `postinstall` command that downloaded and executed a remote binary. That command has been removed from `package.json`. Review the dependency lockfile and repository history before using an existing checkout, and do not reuse credentials that may have been exposed in public files.

```bash
git clone https://github.com/Jiraya23/back_eduplatform_app.git
cd back_eduplatform_app
npm install
```

## Environment

Configure the API base URL in a local `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Use the appropriate URL for your environment. Never commit real secrets or private credentials.

## Development

```bash
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm run start
```

## Project structure

```
src/
├── app/          # Next.js routes and layouts
├── components/   # UI components grouped by feature
├── hooks/        # Reusable React hooks
└── lib/          # Shared utilities, API client and constants

admina/           # Interface screenshots
docs/             # Development progress and project notes
```

## Security

- Do not commit `.env.local`, API tokens, passwords or production credentials.
- Use dedicated local test accounts and rotate any credential that has been exposed.
- Review third-party install scripts before running package installation commands.

## Repository

https://github.com/Jiraya23/back_eduplatform_app
