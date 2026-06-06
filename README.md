# Thailand Telepharmacy Platform Homepage

Static Sites homepage for the Thailand Telepharmacy Platform requirements.

## Scope

- Thai-first executive landing page
- Role-login app prototype at `/app-prototype`
- Interactive static prototype at `/prototype`
- Static homepage route at `/`
- No database, authentication, upload, teleconsultation, claim, or dispensing workflows
- `.openai/hosting.json` keeps optional D1 and R2 bindings set to `null`

## Commands

```bash
npm install
npm run dev
npm run build
```

## Deployment

The default scripts target Vercel's standard Next.js build:

- `npm run build` creates `.next/`
- `npm run start` runs `next start`

Sites / Cloudflare-compatible builds remain available separately:

- `npm run sites:build`
- `npm run sites:dev`
- `npm run sites:start`

## Content Source

The homepage summarizes `Thailand Telepharmacy Platform Requirements.docx`.
