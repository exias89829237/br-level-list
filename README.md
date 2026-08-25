# br-level-list

Minimal Pointercrate-like starter focused on level lists and submissions.

Environment variables (create .env.local):

- DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
  - For local dev you can use SQLite: sqlite:./prisma/dev.db
- GITHUB_ID=your_github_oauth_app_client_id
- GITHUB_SECRET=your_github_oauth_app_client_secret
- NEXTAUTH_URL=http://localhost:3000
- NEXT_PUBLIC_ADMIN_GITHUB_USERNAME=exias89829237

Quick start

1. Install dependencies
   npm install
2. Generate Prisma client
   npx prisma generate
3. Run migrations (or use sqlite for quick start)
   npx prisma migrate dev --name init
4. Run dev server
   npm run dev

Notes
- The Add Level page (/add-level) is protected: only the GitHub user set in NEXT_PUBLIC_ADMIN_GITHUB_USERNAME can add levels.
- Auth is via GitHub OAuth (NextAuth). Configure a GitHub OAuth App and set GITHUB_ID and GITHUB_SECRET.
