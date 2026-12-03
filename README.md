# AjiraHub

**Nafasi za Kazi Tanzania** – Modern job aggregation platform for Tanzania.

AjiraHub aggregates the latest job openings from BrighterMonday, ZoomTanzania, Ajira Portal and other official sources. Job seekers browse and apply on the original sites. No login required for users.

## Features

- Clean, fast, mobile-first design (2026 style)
- Real-time job feed with featured jobs
- AI-powered job fetching via Groq (rejects "Unknown Company")
- Admin dashboard with full control
- Adsterra ads support (editable from Settings)
- No user accounts / no CV collection
- Dark mode support
- Fully responsive

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **AI**: Groq (openai/gpt-oss-120b)
- **Deployment**: Vercel ready

## Getting Started

### 1. Clone & Install

```bash
git clone <your-repo>
cd ajirahub
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GROQ_API_KEY=
JWT_SECRET=long-random-string-at-least-32-characters
NEXT_PUBLIC_SITE_URL=https://ajirahub.online
```

### 3. Database Setup

1. Create a new Supabase project (or use existing)
2. Go to SQL Editor and run the entire `schema.sql` file
3. Get the Service Role Key from Project Settings → API

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Admin Access

Go to `/admin`:

- First visit → Create Super Admin account
- Later visits → Login only

Normal users never see admin pages.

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
3. Add all environment variables
4. Deploy

## License

Private – All rights reserved.
