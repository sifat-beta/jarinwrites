# jarinwrites (Next.js + Prisma + NextAuth + Tailwind)

Minimal, modern portfolio + blog with parallax hero and a simple dashboard.

## Zero-CLI Deploy (GitHub + Vercel)
1. **Unzip** this project. Go to GitHub → new repo `jarinwrites` → **Upload files** (drag the folder) → Commit.
2. In **Vercel → New Project → Import Git** → select `jarinwrites`.
3. Add Environment Variables:
   - `NEXTAUTH_URL` = https://your-project.vercel.app
   - `NEXTAUTH_SECRET` = (random string)
   - `DATABASE_URL` = (Neon Postgres URL)
   - `ADMIN_EMAIL` = sifatsid@gmail.com
   - `ADMIN_PASSWORD` = (your password)
   - `GA_MEASUREMENT_ID` = (optional)
4. Click **Deploy**. The build will **auto-create tables** and **seed** demo content.

## Sign in
- Go to `/signin` with your admin email/password.
- Then open `/dashboard`.

## Notes
- We used credentials login for simplicity. We can switch to email magic links later.
- To re-run seed locally: `node prisma/seed.js`