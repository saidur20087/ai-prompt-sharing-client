# PromptCraft: AI Prompt Sharing & Marketplace

**Purpose:** a community marketplace where people create, discover, bookmark, review and sell access to AI prompts for ChatGPT, Gemini, Claude, Midjourney and more. It has role-based dashboards (User, Creator, Admin), prompt moderation, Stripe premium access and analytics.

- **Live site:** https://YOUR-CLIENT.vercel.app
- **Server repo:** link your server repository here
- **Admin login:** `admin@example.com` / `YourPassword` (replace with your real admin)

## Key features
- Email/password and **Google login** (better-auth). Every new account starts as `user`
- **JWT-protected API**: the client gets a short-lived JWT from better-auth and sends it as `Authorization: Bearer`; the Express server verifies it and checks the role in MongoDB
- **Role-based access** (User / Creator / Admin) on both the UI routes and the API
- Reloading any private route keeps you on it (no redirect to login)
- Home: animated hero with search and random trending tags, 6 featured prompts, Why Choose Us, How It Works, Top Creators, Customer Reviews, Categories, FAQ + CTA (Framer Motion)
- All Prompts: **server-side** search, filters (category, AI tool, difficulty), sorting (popular, most copied, latest) and **pagination**
- Prompt details (private route): copy with counter, bookmark toggle (no duplicates), ratings and reviews, report modal, social share, **premium lock** (content is never sent to free users)
- **Stripe** one-time $5 premium, verified on the server, transaction saved, redirect back to the previous page
- User dashboard: add prompt (free limit 3), my prompts (update, delete, analytics), saved prompts, my reviews, profile
- Creator dashboard: summary cards and Recharts charts (copies, prompt growth)
- Admin dashboard: users (change role, delete), prompts (approve, reject with feedback, feature, delete), payments, reported prompts (remove, warn, dismiss), analytics
- Loading skeletons and spinners, custom 404 and error pages, responsive layout, dark / light theme toggle, image upload (imgbb)

## NPM packages
`next`, `react`, `react-dom`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `framer-motion`, `recharts`, `react-toastify`, `react-icons`, `lucide-react`, `canvas-confetti`, `tailwindcss`

## Run locally
```bash
npm install
cp .env.example .env.local      # then fill in the values
npm run dev                     # http://localhost:3000
```
The server (separate repo) must run on `NEXT_PUBLIC_API_URL`. See `.env.example` for every variable.
