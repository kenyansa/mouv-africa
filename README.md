# Mouv Africa

- A minimalist React + Tailwind property discovery experience built around the supplied Mouv API collection.

## Vercel deployment

Add these variables in Vercel for the Production environment before building:

- `VITE_CORE_URL=https://app.mconnect.africa/core`
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_SKEY` only if the public listings API requires an `SKEY`

The Mouv API currently allows browser CORS, so the frontend calls it directly and no Vercel API proxy is required. After changing `VITE_*` variables, redeploy because Vite embeds them at build time. Also add the deployed Vercel domain to Firebase Authentication's authorized domains.

## Authentication

- Firebase
