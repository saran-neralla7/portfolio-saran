# 🚀 Saran Neralla — Portfolio Website

A production-ready personal portfolio built with **Next.js 14**, **Express.js**, **PostgreSQL**, and premium Apple-inspired design.

## ✨ Features

- **10 cinematic public sections** — Hero (3D), About, Tech Stack, Projects, Experience, Education, Certifications, Testimonials, Contact, Footer
- **Full CMS admin panel** — Manage all content via `/admin` with JWT authentication
- **3D & Animations** — React Three Fiber geometry, Framer Motion, GSAP-ready, custom cursor
- **Advanced features** — Visitor counter, resume download, "hire me" confetti easter egg, PWA support
- **SEO optimized** — Dynamic metadata, sitemap, robots.txt
- **Docker-ready** — One-command deployment with `docker-compose`

## 📁 Project Structure

```
saran-portfolio/
├── backend/           # Express.js REST API
│   ├── prisma/        # Schema + seed file
│   ├── src/
│   │   ├── routes/    # 12 API route files
│   │   ├── middleware/ # JWT auth + file upload
│   │   └── lib/       # Prisma client
│   └── Dockerfile
├── frontend/          # Next.js 14 (App Router)
│   ├── app/
│   │   ├── page.tsx   # Portfolio home
│   │   └── admin/     # Admin panel (11 pages)
│   ├── components/
│   │   ├── sections/  # 10 public sections
│   │   └── ui/        # Cursor, easter egg, widgets
│   ├── lib/api.ts     # API helper
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL (or use Docker)

### 1. Clone & Install

```bash
# Backend
cd backend
cp .env.example .env   # Edit DATABASE_URL if needed
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev             # → http://localhost:5000

# Frontend (new terminal)
cd frontend
npm install
npm run dev             # → http://localhost:3000
```

### 2. Admin Login
- URL: `http://localhost:3000/admin/login`
- Email: `admin@saranneralla.com`
- Password: `changeme123`

### 3. Docker Deployment

```bash
docker-compose up --build
```

## 🔑 Environment Variables

### Backend (`.env`)
| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for JWT tokens |
| `PORT` | API port (default: 5000) |
| `FRONTEND_URL` | CORS origin |
| `GITHUB_USERNAME` | For GitHub stats |
| `SPOTIFY_*` | For Spotify widget |

### Frontend (`.env.local`)
| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend API URL |
| `NEXT_PUBLIC_GITHUB_USERNAME` | GitHub username |

## 📬 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | — | Admin login |
| GET | `/api/profile` | — | Get profile |
| GET | `/api/projects` | — | List projects |
| GET | `/api/experience` | — | List experience |
| GET | `/api/education` | — | List education |
| GET | `/api/skills` | — | List skills |
| GET | `/api/certifications` | — | List certs |
| GET | `/api/testimonials` | — | List testimonials |
| POST | `/api/contact` | — | Submit contact form |
| POST | `/api/analytics/visit` | — | Track visitor |
| PUT | `/api/*` | JWT | Admin CRUD |
| DELETE | `/api/*` | JWT | Admin delete |

## 🎨 Design System

- **Colors**: #0a0a0a, #111111, #1c1c1e, #f5f5f7, #0071e3
- **Fonts**: Inter + Plus Jakarta Sans
- **Dark mode only** — WCAG AA compliant

---

Built with ❤️ by Saran Neralla
