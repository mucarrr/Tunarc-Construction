# TUNARC Development

European marketing site for TUNARC — construction, architecture, project management, mechanical/electrical/plumbing and energy.

- **Stack:** Next.js 16, Tailwind v4, next-intl (EN/EL), SMTP contact
- **Domain:** [tunarcdevelopment.com](https://tunarcdevelopment.com)
- **Contact:** info@tunarcdevelopment.com

## Dev

```bash
npm install
cp .env.example .env.local   # add SMTP_PASS (Google app password)
npm run dev
```

Open `/en` or `/el`.

Contact form mail goes out over Google Workspace SMTP (`smtp.gmail.com`). Use an app password for `SMTP_USER`, not the normal account password.
