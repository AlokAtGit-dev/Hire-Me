
# Freelancer Offer Site

A ready-to-deploy React (Vite) + Tailwind single-page site for collecting project requests.

## Quick start
1. Open this folder in VS Code.
2. Run: `npm install`
3. Run: `npm run dev` and open the shown localhost URL.
4. Build for production: `npm run build` (outputs to `dist/`).

## Netlify Forms (no backend required)
- The quote form is set up with Netlify Forms. After deploying to Netlify, submissions appear in **Forms**.
- To receive emails/Slack, configure notifications in Netlify.

## Webhook (optional)
- Set `WEBHOOK_URL` in `src/App.jsx` to post JSON to Zapier/Make/Slack/your-API instead of Netlify Forms.

## Customize
- Update branding in `BRAND` inside `src/App.jsx` (name, email, phone, tagline).
- Edit sections (Services, Work, FAQ) directly in `src/App.jsx`.

## Tech
- Vite + React 18
- Tailwind CSS
- Framer Motion
- lucide-react icons
