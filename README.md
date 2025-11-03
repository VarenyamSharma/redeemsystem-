# Redeem System


This repository contains a small Next.js (App Router) application that demonstrates a redeem-code workflow with an admin dashboard and a user redeem page. The UI uses Tailwind CSS and shadcn-style primitives. The project includes a lightweight client-side demo auth (for quick trials) and server APIs backed by MongoDB.

---

## Quick start (development)

Prerequisites

- Node.js 18.x or 20.x (LTS recommended)
- npm (or yarn/pnpm)

Install dependencies:

```powershell
npm install
```

Run the dev server:

```powershell
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Environment variables

This project requires a MongoDB connection string for the API routes that persist codes and redemptions.

Create a `.env.local` file at the project root and add the following variable:

```text
MONGODB_URI=your-mongodb-connection-string
```

Notes

- The repository currently contains an example `.env.local` (for local/demo use). Replace the URI with your own MongoDB Atlas/Local connection string before deploying or sharing the repo.
- Example format (MongoDB Atlas):
	`mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/mydb?retryWrites=true&w=majority`

Security reminder

- Do NOT commit secret keys (including database passwords) to your repo. Use environment variables in CI/deployment platforms.

---

## Demo credentials

These credentials are wire-up for the client-side demo login and will redirect to different pages for the demo:

- Admin
	- Email: `admin@demo.com`
	- Password: `Admin@123`

- User
	- Email: `user@demo.com`
	- Password: `User@123`

Notes

- The current demo auth sets a `role` key in `localStorage` and is intended only for local demonstrations. It is not secure — a user can spoof `localStorage` values. For production you should implement server-side authentication and session management.

---

## Available scripts

- `npm run dev` — start Next.js dev server
- `npm run build` — build for production
- `npm run start` — start production server (after build)
- `npm run lint` — run ESLint

Example (PowerShell):

```powershell
npm run build; npm run start
```

---

## Deployment

You can deploy this project to Vercel (recommended for Next.js) or any platform that supports Node.js and the Next.js build output.

Steps for Vercel

1. Import the repository in Vercel.
2. Set the environment variable `MONGODB_URI` in the Vercel project settings (Production/Preview/Development as appropriate).
3. Use the default build command (`npm run build`) and the default output directory.
4. Deploy.

Deployment link

- If you deploy the app, paste your deployment URL here (for example: `https://redeem-system.vercel.app`).

---

## Notes & recommendations

- Client-side demo auth: currently the app uses a simple client-only demo login that sets `localStorage.role` and `localStorage.roleEmail`. This is great for local demos but not secure. Replace with real authentication (NextAuth, custom JWT/session cookies, etc.) for production.
- Server protection: add middleware or server-side checks to protect `/admin` routes. The current admin protection is client-side only.
- Secrets: remove any committed `.env.local` or secret values before publishing.

---

## Troubleshooting

- Error: `MONGODB_URI is not set` — make sure `.env.local` exists and contains `MONGODB_URI`.
- If pages don't reflect theme changes — confirm `next-themes` provider is mounted in `app/layout.tsx` (this project includes a `ThemeProviderClient` wrapper already wired into the layout).

If you want, I can:

- Add a `.env.example` that contains placeholder values (safe to commit).
- Implement server-side auth/session and middleware to protect `/admin` fully.
- Add basic seed scripts to create an admin user in the database.

---

Credits

- Built with Next.js (App Router), Tailwind CSS and shadcn-style primitives.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
