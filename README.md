# FitTrack (Stage 1)
Run: `npm install`, copy `.env.example` to `.env.local`, fill it from Firebase console > Project settings > Your apps, then `npm run dev`. Build: `npm run build`.
Firebase: enable Authentication and Firestore. Storage is not used. Never leave rules in test mode.
Folders: components, pages, layouts, context, types, utils, firebase, styles. (hooks, services, assets are reserved.)
Done: responsive shell, 5-page navigation, sample dashboard, chart, preview quick actions, Firebase module.
Later: sign-in, Firestore saving, food and workout logs, reports, profile and goals, PWA manifest and offline support.

## Stage 2: Google sign-in
Enable Google under Authentication > Sign-in method. Publish firestore.rules under Firestore Database > Rules.

## Stage 6: install and deploy
Netlify: import the GitHub repo, add the six VITE_FIREBASE_* variables, deploy, then add the site's domain in Firebase > Authentication > Settings > Authorized domains.
Sign-in uses a popup. If it fails in the installed iPhone app, redirect sign-in needs authDomain on your own domain with /__/auth proxied; do not just swap in signInWithRedirect.
