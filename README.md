# POGO Mobile

Capacitor-wrapped React app for POGO Progress. Compiles to iOS and Android from a single Vite + React + TypeScript codebase.

Split out of the `POGO-Progress` monorepo so the website and the mobile app can be deployed and versioned independently.

## Stack
- React 18, TypeScript, Vite
- Capacitor (iOS + Android)
- Supabase client
- styled-components

## Scripts
```
npm install
npm run dev       # local browser preview
npm run build     # production bundle to dist/
npx cap sync      # copy web build into native projects
npx cap open ios  # open the iOS project in Xcode
npx cap open android
```

## Web preview on Vercel
The web build (`dist/`) can be deployed directly to Vercel. Use the default Vite settings.
