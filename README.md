# Elite Safety and Maintenance Consulting Ltd — Website

A full-stack website built with Vue 3 (frontend) + Express (backend).

## Project Structure

```
elite-safety-website/
├── frontend/     # Vue 3 + Vite + Tailwind CSS
└── backend/      # Node.js + Express API
```

## Prerequisites

- Node.js 18+
- npm or pnpm

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev       # development server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build
```

### Hero Images
The hero/about images are loaded from Unsplash (requires internet connection).  
To use your own images:
1. Place your images inside `frontend/public/images/`
2. Update the `src` values in `src/components/HeroSection.vue` and `src/components/AboutSection.vue`

---

## Backend Setup

```bash
cd backend
npm install
npm start         # starts on http://localhost:3000
```

The backend exposes a single endpoint:

| Method | Path           | Description                     |
|--------|----------------|---------------------------------|
| POST   | /api/contact   | Receives contact form submissions |

### Environment Variables

Create a `backend/.env` file (optional – for email notifications):

```env
PORT=3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=yourpassword
CONTACT_RECIPIENT=info@elitesafety.rw
```

---

## Running Both Together (Development)

Open two terminals:

```bash
# Terminal 1 — Backend
cd backend && npm install && npm start

# Terminal 2 — Frontend
cd frontend && npm install && npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## Production Deployment

```bash
# Build frontend
cd frontend && npm run build

# Copy dist/ into backend/public/ and serve statically
cp -r dist/ ../backend/public/
cd ../backend && npm start
# Now visit http://localhost:3000
```
