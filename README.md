# Toolora AI — starter website

Responsive AI tools directory built with Next.js 14. Includes search, category and pricing filters, individual tool pages, affiliate disclosure and redirect routes, and a starter admin information page.

## Requirements
- Node.js 20 LTS or newer
- npm
- Free GitHub and Vercel accounts

## Run locally
1. Install Node.js LTS from https://nodejs.org/.
2. Extract this ZIP and open a terminal in the `toolora-ai` folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Add approved affiliate links
Edit `lib/tools.ts`. Add the exact partner tracking URL to `affiliateUrl` only after the provider approves you. The tool detail page will route the visitor through `/go/tool-slug` before redirecting. This starter logs click events to server logs only; persistent analytics are not included.

## Deploy free on Vercel (no domain needed)
1. Create a GitHub account at https://github.com/ and a repository named `toolora-ai`.
2. Upload the contents of this folder so `package.json` is at the repository root.
3. Create a Vercel account at https://vercel.com/ using GitHub.
4. Choose Add New → Project, import the repository, and keep the detected Next.js settings.
5. Select Deploy. Vercel assigns a free `*.vercel.app` address if available.
6. Test the deployed site. Push future changes to GitHub to trigger deployments.

A custom domain is optional and can be connected later in Vercel → Project → Settings → Domains.

## Important limitations before monetizing
- This is a working directory starter, not a complete admin/analytics SaaS.
- The admin page is informational, not a protected editing panel. Do not rely on it for private administration.
- Add database storage, secure admin authentication and persistent click analytics before scaling.
- The sample catalogue is for demonstration. It does not imply active affiliate partnerships or verified current pricing.
- Clearly disclose affiliate relationships and sponsored placements. Add real contact details and update the privacy notice before launch.
- Check each affiliate program's rules on paid ads, brand bidding, email and social traffic.

## Next development phase
Connect Supabase for database-backed listings and click events, then add secure admin login and listing management. Integrate an ad network only when the site has enough original useful content and meets its requirements.
