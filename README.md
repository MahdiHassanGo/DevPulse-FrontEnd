# DevPulse Frontend

A modern, dark-themed Next.js frontend for the DevPulse issue tracking platform. Built to communicate with the DevPulse REST API for managing bugs and feature requests across software teams.

---
<img width="1156" height="848" alt="image" src="https://github.com/user-attachments/assets/4ebd10bd-6175-4d73-afd4-dc5eafdac49c" />


## Live Frontend URL

```
https://dev-pulse-front-end.vercel.app/issues
```

---
## Live Backend URL

```
https://assignment-2-sable-chi.vercel.app
```

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14 (App Router) | React framework with file-based routing |
| TypeScript | Type-safe development |
| Tailwind CSS | Utility-first styling |
| React Context API | Global auth state management |
| Google Fonts (Syne, Outfit, JetBrains Mono) | Typography |

---
<img width="1237" height="809" alt="image" src="https://github.com/user-attachments/assets/5a0be3f8-3424-4226-8cd8-5a2e92cf8cc8" />

## Features

- **Authentication** — Login and signup with JWT stored in `localStorage`, auto-login after registration
- **Role-Based UI** — Navbar displays role badge (`contributor` / `maintainer`), UI adapts based on permissions
- **Issue List** — Filterable and sortable issue board with skeleton loading and empty states
- **Issue Detail** — Full issue view with inline editing and delete confirmation
- **Permission Enforcement** — Edit only shown to issue owner (if status is `open`) or maintainers; delete only for maintainers; status field only editable by maintainers
- **Create Issue** — Interactive type selector cards, live character counters, client-side validation
- **Responsive** — Works across mobile, tablet, and desktop

---
<img width="1182" height="852" alt="image" src="https://github.com/user-attachments/assets/57dda0f3-55c1-4c4a-aaff-4d31e7d2e912" />

## Project Structure

```
devpulse-frontend/
├── app/
│   ├── layout.tsx               # Root layout — Navbar + AuthProvider wrapper
│   ├── page.tsx                 # Redirects to /issues
│   ├── login/
│   │   └── page.tsx             # Login form
│   ├── signup/
│   │   └── page.tsx             # Signup form with role selector
│   └── issues/
│       ├── page.tsx             # Issue list with filters
│       ├── new/
│       │   └── page.tsx         # Create issue form
│       └── [id]/
│           └── page.tsx         # Issue detail, edit, delete
├── components/
│   ├── Navbar.tsx               # Sticky top nav with auth state
│   └── IssueCard.tsx            # Issue card with type/status badges
├── context/
│   └── AuthContext.tsx          # JWT + user state, login/logout helpers
├── lib/
│   ├── api.ts                   # All typed API functions
│   └── types.ts                 # Shared TypeScript interfaces
├── .env.local.example           # Environment variable template
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## Setup & Installation

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Steps

**1. Unzip and enter the project folder**
```bash
cd devpulse-frontend
```

**2. Install dependencies**
```bash
npm install
```

**3. Set up environment variables**
```bash
cp .env.local.example .env.local
```

The `.env.local.example` already points to the live backend:
```env
NEXT_PUBLIC_API_URL=https://assignment-2-sable-chi.vercel.app
```

**4. Start the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**5. Build for production**
```bash
npm run build
npm start
```

---

## Pages & Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Redirects to `/issues` |
| `/issues` | Public | Issue list with sort/filter controls |
| `/issues/[id]` | Public | Issue detail view |
| `/issues/new` | Authenticated | Create a new issue |
| `/login` | Public | Login form |
| `/signup` | Public | Registration form |

---

## API Integration

All API calls are centralised in `lib/api.ts`. The base URL is read from the `NEXT_PUBLIC_API_URL` environment variable.

Authentication tokens are sent in the `Authorization` header as a raw JWT:

```
Authorization: <token>
```

### Calls Made

| Method | Endpoint | Used On |
|--------|----------|---------|
| `POST` | `/api/auth/signup` | Signup page |
| `POST` | `/api/auth/login` | Login page, auto-login after signup |
| `GET` | `/api/issues` | Issues list page |
| `GET` | `/api/issues/:id` | Issue detail page |
| `POST` | `/api/issues` | Create issue page |
| `PATCH` | `/api/issues/:id` | Issue detail (edit form) |
| `DELETE` | `/api/issues/:id` | Issue detail (maintainer only) |

---

## Permission Logic (UI)

| Action | Contributor | Maintainer |
|--------|-------------|------------|
| View issues | ✅ | ✅ |
| Create issue | ✅ (must be logged in) | ✅ |
| Edit own issue | ✅ (only if status is `open`) | ✅ |
| Edit any issue | ❌ | ✅ |
| Change issue status | ❌ | ✅ |
| Delete issue | ❌ | ✅ |

---

## Design System

| Element | Value |
|---------|-------|
| Background | `#09090b` (near-black) |
| Surface / Cards | `#18181b` (zinc-900) |
| Border | `#27272a` (zinc-800) |
| Accent | `#f97316` (orange) |
| Display Font | Syne — bold geometric headings |
| Body Font | Outfit — clean readable UI text |
| Mono Font | JetBrains Mono — labels, badges, IDs |

### Status Colors

| Status | Color |
|--------|-------|
| Open | Blue |
| In Progress | Amber |
| Resolved | Emerald |

### Type Colors

| Type | Color |
|------|-------|
| Bug | Red |
| Feature Request | Violet |

---

## Author

**Asif**