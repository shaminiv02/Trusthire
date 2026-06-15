# TrustHire AI - Deployment Playbook

This guide outlines the steps to deploy TrustHire AI to a production environment.

## 🏗 Architecture Overview

- **Frontend:** Next.js 15 (Vercel)
- **Backend:** FastAPI (Render/Railway/Docker)
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Clerk
- **AI Engine:** OpenAI GPT-4o

## 🚀 Step 1: Database Setup (Supabase)

1. Create a new project on [Supabase](https://supabase.com).
2. Copy the **Connection String** (Transaction mode recommended).
3. Run migrations (if using Alembic) or allow SQLAlchemy to create tables on first run.

## 🔐 Step 2: Authentication (Clerk)

1. Go to the [Clerk Dashboard](https://dashboard.clerk.com).
2. Configure your instance and get your `PUBLISHABLE_KEY` and `SECRET_KEY`.
3. Set up **JWT Templates** if you need custom claims (e.g., user roles).

## ⚡ Step 3: Backend Deployment (Render)

1. Connect your GitHub repository to [Render](https://render.com).
2. Create a new **Web Service**.
3. Use the provided `render.yaml` or manually set:
   - **Environment:** Python
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port 8000`
4. Add **Environment Variables**:
   - `DATABASE_URL`
   - `OPENAI_API_KEY`
   - `CLERK_API_KEY`
   - `CLERK_JWKS_URL`

## 🎨 Step 4: Frontend Deployment (Vercel)

1. Import your repository into [Vercel](https://vercel.com).
2. Vercel will auto-detect Next.js.
3. Add **Environment Variables**:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `NEXT_PUBLIC_API_URL` (Point to your Render URL)

## 🛠 Scaling & Maintenance

- **Caching:** Use Redis for caching OpenAI responses to save costs.
- **Monitoring:** Integrate Sentry for error tracking.
- **Backups:** Enable automated backups in Supabase.

---
Built by the TrustHire AI Engineering Team.
