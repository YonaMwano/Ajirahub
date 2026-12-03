# AjiraHub

**Nafasi za Kazi Tanzania** – Modern job aggregation platform for Tanzania (2026).

AjiraHub aggregates the latest job openings from ZoomTanzania, BrighterMonday, Ajira Portal and other sources using AI (Groq). Job seekers browse freely and apply on the original sites. No user login required.

## Features

- Clean, fast, mobile-first design
- Real-time job feed with Featured jobs (yellow cards)
- AI-powered job fetching via Groq (openai/gpt-oss-120b)
- Admin dashboard with full control (first user = Super Admin)
- Saved jobs (localStorage – no login)
- Dark mode support
- Fully responsive

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Supabase (PostgreSQL)
- Tailwind CSS v4
- Lucide React icons
- Groq AI
- Jose + bcryptjs for admin auth
- Vercel ready

## Getting Started

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd ajirahub
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill the values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GROQ_API_KEY=
JWT_SECRET=generate-a-long-random-string-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Never commit `.env.local`.**

### 3. Database Setup

1. Create a Supabase project
2. Go to **SQL Editor**
3. Paste and run the full schema from `schema.sql` (included in this project)

### 4. Run Locally

```bash
npm run dev
```

Open http://localhost:3000

### 5. Admin Access

1. Go to http://localhost:3000/admin
2. If no admin exists → Create Super Admin account
3. After that only Login is available
4. Use **Fetch Jobs** to pull new jobs via Groq AI

## Project Structure

```
src/
├── app/
│   ├── (public pages)
│   ├── admin/          # Protected admin area
│   └── api/            # API routes
├── components/
├── lib/
└── types/
```

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add the same environment variables
4. Deploy

## Notes

- Users never login
- CVs are never collected
- Featured jobs are controlled from Admin → All Jobs
- Expired jobs (past deadline) should be marked expired via cron or manual action

## License

Private – All rights reserved.
