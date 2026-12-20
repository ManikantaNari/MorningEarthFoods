# MorningEarthFoods V5

Source snapshot from the Higgsfield project at revision 82f5524. All tracked files are under this folder, including the original .github workflow. Review its deployment settings before pushing to a new repository.

## Local development

Install Bun and Node.js, open a terminal in the extracted folder and run

```sh
cd app
bun install --frozen-lockfile
bun run dev
```

Use the local address printed by Vite. The development server alone may lack the DB binding. For a worker-backed preview, enable the commented D1 binding named DB in app/wrangler.jsonc as described there. From app, run

```sh
bun run build
bunx wrangler d1 migrations apply DB --local
bunx wrangler dev
```

Use local development data. The two SQL migrations contain schema and initial data. This export excludes the live database, provider credentials, runtime secrets, installed dependencies and Git history. Configure MEF_ADMIN_KEY privately on the server to enable admin writes. Keep secrets out of Git and browser bundles.

## Where to edit

- app/src/components/Morning.tsx and app/src/hooks/useMorning.ts control the honey pour.
- app/src/components/Story.tsx and Film.tsx control pantry chapters and product views.
- app/src/lib/catalog.ts and pantry.ts contain copy, packs and ordering details.
- app/src/routes contains the homepage, product routes, benefits, certificates, admin and API.
- app/src/lib/shop.server.ts handles shop settings. Inspect app/migrations before changing the database.
- app/public contains product cutouts, process photos, QR artwork and fonts.
- app/src/styles.css contains responsive styling.

This is the current Higgsfield and Cloudflare version. Vercel and Supabase would require a server and database migration. Confirm your permanent certificate URL before printing packaging.
